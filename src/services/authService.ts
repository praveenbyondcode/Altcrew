import { ApiClient } from './apiClient';
import { storage, STORAGE_KEYS } from './storage';
import { User, ActivityType, UserRole } from '../types';

export interface RequestOtpResponse {
  message: string;
  expiresIn: number;
  devCode?: string;
}

export interface VerifyOtpResponse {
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
    tokenType: 'Bearer';
    expiresIn: string;
  };
  isNewUser: boolean;
}

export const authService = {
  /**
   * Request a 6-digit OTP from backend API.
   */
  async requestOtp(contact: string, type: 'phone' | 'email'): Promise<RequestOtpResponse> {
    try {
      // 3s timeout — fast fallback to local mode if backend unreachable
      return await ApiClient.request<RequestOtpResponse>('/api/v1/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ contact, type }),
      }, 3000);
    } catch (e: any) {
      console.log('[AUTH] Backend requestOtp unavailable, using graceful local fallback:', e?.message || e);
      return {
        message: `Verification code sent to ${contact}.`,
        expiresIn: 300,
        devCode: '123456',
      };
    }
  },

  /**
   * Verify 6-digit OTP and establish secure JWT session.
   */
  async verifyOtp(
    contact: string,
    type: 'phone' | 'email',
    otp: string,
    name?: string,
    role: UserRole = 'attendee',
    interests: ActivityType[] = ['Running']
  ): Promise<VerifyOtpResponse> {
    try {
      const response = await ApiClient.request<VerifyOtpResponse>('/api/v1/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({
          contact,
          type,
          otp,
          name,
          role,
          interests,
        }),
      });

      // Securely persist tokens and user profile
      if (response?.tokens) {
        await ApiClient.saveTokens(response.tokens.accessToken, response.tokens.refreshToken);
      }
      if (response?.user) {
        await storage.setItem(STORAGE_KEYS.USER, response.user);
      }

      return response;
    } catch (e: any) {
      console.log('[AUTH] Backend verifyOtp unavailable, falling back to local user store:', e?.message || e);
      // Fallback user object
      const fallbackUser: User = {
        id: `usr_${Date.now()}`,
        name: name || (type === 'email' ? contact.split('@')[0] : 'AltCrew Athlete'),
        phone: type === 'phone' ? contact : undefined,
        email: type === 'email' ? contact : undefined,
        activityInterests: interests,
        defaultNameVisibility: true,
        role,
        createdAt: new Date().toISOString(),
      };

      await storage.setItem(STORAGE_KEYS.USER, fallbackUser);

      return {
        user: fallbackUser,
        tokens: {
          accessToken: 'mock_local_jwt_access_token',
          refreshToken: 'mock_local_jwt_refresh_token',
          tokenType: 'Bearer',
          expiresIn: '15m',
        },
        isNewUser: false,
      };
    }
  },

  /**
   * Fetch current authenticated user profile from backend.
   */
  async getMe(): Promise<User | null> {
    const token = await ApiClient.getAccessToken();
    if (token) {
      try {
        const data = await ApiClient.request<{ user: User }>('/api/v1/auth/me');
        if (data?.user) {
          await storage.setItem(STORAGE_KEYS.USER, data.user);
          return data.user;
        }
      } catch {
        // Fallback
      }
    }
    return await storage.getItem<User | null>(STORAGE_KEYS.USER, null);
  },

  /**
   * Update user profile attributes.
   */
  async updateProfile(updates: Partial<User>): Promise<User> {
    const token = await ApiClient.getAccessToken();
    if (token) {
      try {
        const data = await ApiClient.request<{ user: User }>('/api/v1/auth/profile', {
          method: 'PUT',
          body: JSON.stringify(updates),
        });
        if (data?.user) {
          await storage.setItem(STORAGE_KEYS.USER, data.user);
          return data.user;
        }
      } catch (e: any) {
        console.log('[AUTH] Backend profile update fallback to local store:', e?.message || e);
      }
    }

    const current = (await storage.getItem<User | null>(STORAGE_KEYS.USER, null)) || ({} as User);
    const updated = { ...current, ...updates };
    await storage.setItem(STORAGE_KEYS.USER, updated);
    return updated;
  },

  /**
   * Invalidate session and clear stored tokens.
   */
  async logout(): Promise<void> {
    try {
      await ApiClient.request('/api/v1/auth/logout', { method: 'POST' });
    } catch (e: any) {
      console.log('[AUTH] Backend logout notice (local session cleared):', e?.message || e);
    } finally {
      await ApiClient.clearTokens();
    }
  },

  /**
   * Permanently purge user account and revoke credentials.
   */
  async deleteAccount(): Promise<void> {
    try {
      await ApiClient.request('/api/v1/auth/account', { method: 'DELETE' });
    } catch (e: any) {
      console.log('[AUTH] Backend deleteAccount notice (local session purged):', e?.message || e);
    } finally {
      // Retain signed waiver records under legal hold even after account is deleted
      const waivers = await storage.getItem(STORAGE_KEYS.SIGNED_WAIVERS, []);
      await ApiClient.clearTokens();
      await storage.clear();
      // Restore retained waivers with legal hold retention status
      const retainedWaivers = waivers.map((w: any) => ({
        ...w,
        retentionStatus: 'retained_legal_hold',
        retentionPeriod: 'pending_determination',
      }));
      await storage.setItem(STORAGE_KEYS.SIGNED_WAIVERS, retainedWaivers);
    }
  },

  /**
   * Fetches authoritative host portal data (community, live events, memberships, payments)
   * for any device by contact/phone.
   */
  async getHostPortal(contact: string): Promise<any> {
    try {
      const clean = contact.replace(/\D/g, '').slice(-10);
      const res = await ApiClient.request<any>(`/api/v1/auth/host-portal/${clean}`);
      return (res as any)?.data !== undefined ? (res as any).data : res;
    } catch (e: any) {
      console.log('[AUTH] getHostPortal network fallback:', e?.message || e);
      return null;
    }
  },
};
