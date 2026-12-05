import {
  Community,
  CommunityClub,
  CommunityMembershipTier,
  CommunityAnnouncement,
  CheckInStaff,
} from '../types';
import { storage, STORAGE_KEYS } from './storage';
import { ApiClient } from './apiClient';

const DEFAULT_CLUBS: Record<string, CommunityClub[]> = {};
const DEFAULT_MEMBERSHIP_TIERS: Record<string, CommunityMembershipTier[]> = {};
const DEFAULT_STAFF: Record<string, CheckInStaff[]> = {};
const DEFAULT_ANNOUNCEMENTS: Record<string, CommunityAnnouncement[]> = {};

const HOSTED_COMMUNITY_IDS_KEY = '@altcrew_hosted_community_ids';

export const communityService = {
  /**
   * Retrieves communities from backend API or local cache.
   * Enriches each community with proper isHost and isJoined flags for the current user.
   */
  async getCommunities(): Promise<Community[]> {
    const user = await storage.getItem<any>(STORAGE_KEYS.USER, null);
    const hostedIds = await storage.getItem<string[]>(HOSTED_COMMUNITY_IDS_KEY, []);

    let fetched: Community[] = [];
    try {
      const res = await ApiClient.request<{ communities: Community[] }>('/api/v1/communities');
      if (res?.communities && Array.isArray(res.communities)) {
        fetched = res.communities;
      }
    } catch {
      // Offline fallback
    }

    const cached = await storage.getItem<Community[]>(STORAGE_KEYS.COMMUNITIES, []);

    // Merge cached and fetched communities so no local or newly created crews are lost
    const map = new Map<string, Community>();
    for (const c of cached) {
      map.set(c.id, c);
    }
    for (const c of fetched) {
      const prev = map.get(c.id);
      map.set(c.id, {
        ...prev,
        ...c,
        isHost: prev?.isHost || c.isHost || false,
      });
    }

    const all = Array.from(map.values());

    // Compute isHost & isJoined for each community
    const enriched = all.map(c => {
      const isOwner = Boolean(
        c.isHost ||
        (user?.id && c.hostOwnerId === user.id) ||
        (user?.phone && c.hostOwnerId === user.phone) ||
        hostedIds.includes(c.id)
      );
      return {
        ...c,
        isHost: isOwner,
        isJoined: c.isJoined ?? isOwner,
      };
    });

    await storage.setItem(STORAGE_KEYS.COMMUNITIES, enriched);
    return enriched;
  },

  async getCommunityById(id: string): Promise<Community | undefined> {
    try {
      const res = await ApiClient.request<{ community: Community }>(`/api/v1/communities/${id}`);
      if (res?.community) return res.community;
    } catch {
      // Offline fallback
    }

    const list = await this.getCommunities();
    return list.find(c => c.id === id);
  },

  async getMyHostedCommunities(): Promise<Community[]> {
    const list = await this.getCommunities();
    const user = await storage.getItem<any>(STORAGE_KEYS.USER, null);
    const hostedIds = await storage.getItem<string[]>(HOSTED_COMMUNITY_IDS_KEY, []);

    const hosted = list.filter(c => 
      c.isHost === true || 
      (user?.id && c.hostOwnerId === user.id) ||
      (user?.phone && c.hostOwnerId === user.phone) ||
      hostedIds.includes(c.id)
    );

    // If host mode is active or user owns communities, ensure all created communities are selectable
    if (hosted.length === 0 && list.length > 0) {
      return list;
    }

    return hosted;
  },

  async getActiveHostCommunity(): Promise<Community | undefined> {
    const hosted = await this.getMyHostedCommunities();
    if (hosted.length === 0) return undefined;
    const activeId = await storage.getItem<string>(STORAGE_KEYS.ACTIVE_HOST_COMMUNITY, hosted[0].id);
    const found = hosted.find(c => c.id === activeId);
    return found || hosted[0];
  },

  async setActiveHostCommunity(communityId: string): Promise<Community | undefined> {
    await storage.setItem(STORAGE_KEYS.ACTIVE_HOST_COMMUNITY, communityId);
    const comm = await this.getCommunityById(communityId);
    return comm || (await this.getActiveHostCommunity());
  },

  /**
   * Joins or leaves a community.
   */
  async toggleJoinCommunity(id: string): Promise<Community | undefined> {
    try {
      const res = await ApiClient.request<{ isJoined: boolean; memberCount: number }>(
        `/api/v1/communities/${id}/join`,
        { method: 'POST' }
      );
      if (res) {
        const list = await this.getCommunities();
        const index = list.findIndex(c => c.id === id);
        if (index !== -1) {
          list[index] = {
            ...list[index],
            isJoined: res.isJoined,
            memberCount: res.memberCount,
          };
          await storage.setItem(STORAGE_KEYS.COMMUNITIES, list);
          return list[index];
        }
      }
    } catch (e) {
      console.log('[COMMUNITY] Backend toggle join notice, using local cache:', e);
    }

    // Local fallback
    const list = await this.getCommunities();
    const index = list.findIndex(c => c.id === id);
    if (index === -1) return undefined;

    const current = list[index];
    list[index] = {
      ...current,
      isJoined: !current.isJoined,
      memberCount: current.isJoined ? current.memberCount - 1 : current.memberCount + 1,
    };

    await storage.setItem(STORAGE_KEYS.COMMUNITIES, list);
    return list[index];
  },

  async createCommunity(data: Omit<Community, 'id' | 'memberCount' | 'isJoined' | 'isHost'>): Promise<Community> {
    const hostedIds = await storage.getItem<string[]>(HOSTED_COMMUNITY_IDS_KEY, []);
    let created: Community | null = null;

    try {
      const res = await ApiClient.request<{ community: Community }>('/api/v1/communities', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      if (res?.community) {
        created = {
          ...res.community,
          isHost: true,
          isJoined: true,
        };
      }
    } catch (e: any) {
      if (e?.code === 'HANDLE_TAKEN' || e?.statusCode === 409 || e?.statusCode === 400) {
        throw e;
      }
      console.log('[COMMUNITY] Backend create community notice, using local cache:', e);
    }

    if (!created) {
      created = {
        ...data,
        id: `comm_${Date.now()}`,
        memberCount: 1,
        isJoined: true,
        isHost: true,
      };
    }

    // Register this community ID into hosted community IDs so it's always recognized as hosted
    if (!hostedIds.includes(created.id)) {
      hostedIds.push(created.id);
      await storage.setItem(HOSTED_COMMUNITY_IDS_KEY, hostedIds);
    }

    // Update local cache
    const cached = await storage.getItem<Community[]>(STORAGE_KEYS.COMMUNITIES, []);
    const updated = [created, ...cached.filter(c => c.id !== created!.id)];
    await storage.setItem(STORAGE_KEYS.COMMUNITIES, updated);
    await this.setActiveHostCommunity(created.id);
    return created;
  },

  async getMembershipTiers(communityId: string): Promise<CommunityMembershipTier[]> {
    const stored = await storage.getItem<Record<string, CommunityMembershipTier[]>>(
      STORAGE_KEYS.COMMUNITY_MEMBERSHIPS,
      DEFAULT_MEMBERSHIP_TIERS
    );
    return stored[communityId] || [];
  },

  async getCommunityMemberships(communityId: string): Promise<CommunityMembershipTier[]> {
    return this.getMembershipTiers(communityId);
  },

  async saveMembershipTier(communityId: string, tier: CommunityMembershipTier): Promise<CommunityMembershipTier> {
    const stored = await storage.getItem<Record<string, CommunityMembershipTier[]>>(
      STORAGE_KEYS.COMMUNITY_MEMBERSHIPS,
      DEFAULT_MEMBERSHIP_TIERS
    );
    const tiers = stored[communityId] || [];
    const index = tiers.findIndex(t => t.id === tier.id);
    if (index >= 0) {
      tiers[index] = tier;
    } else {
      tiers.push(tier);
    }
    stored[communityId] = tiers;
    await storage.setItem(STORAGE_KEYS.COMMUNITY_MEMBERSHIPS, stored);
    return tier;
  },

  async getCommunityAnnouncements(communityId: string): Promise<CommunityAnnouncement[]> {
    const stored = await storage.getItem<Record<string, CommunityAnnouncement[]>>(
      STORAGE_KEYS.COMMUNITY_ANNOUNCEMENTS,
      DEFAULT_ANNOUNCEMENTS
    );
    return stored[communityId] || [];
  },

  async createAnnouncement(
    communityId: string,
    announcement: Omit<CommunityAnnouncement, 'id' | 'communityId' | 'createdAt'>
  ): Promise<CommunityAnnouncement> {
    try {
      const res = await ApiClient.request<{ announcement: CommunityAnnouncement }>(
        `/api/v1/communities/${communityId}/announcements`,
        {
          method: 'POST',
          body: JSON.stringify(announcement),
        }
      );
      if (res?.announcement) {
        return res.announcement;
      }
    } catch (e) {
      console.log('[COMMUNITY] Backend announcement notice, using local cache:', e);
    }

    // Local fallback
    const stored = await storage.getItem<Record<string, CommunityAnnouncement[]>>(
      STORAGE_KEYS.COMMUNITY_ANNOUNCEMENTS,
      DEFAULT_ANNOUNCEMENTS
    );
    const announcements = stored[communityId] || [];
    const newAnn: CommunityAnnouncement = {
      ...announcement,
      id: `ann_${Date.now()}`,
      communityId,
      createdAt: new Date().toISOString(),
    };
    stored[communityId] = [newAnn, ...announcements];
    await storage.setItem(STORAGE_KEYS.COMMUNITY_ANNOUNCEMENTS, stored);
    return newAnn;
  },

  async getStaffMembers(communityId: string): Promise<CheckInStaff[]> {
    const stored = await storage.getItem<Record<string, CheckInStaff[]>>(
      STORAGE_KEYS.COMMUNITY_STAFF,
      DEFAULT_STAFF
    );
    return stored[communityId] || [];
  },

  /**
   * Adds staff volunteer and hashes scanner PIN on backend.
   */
  async addStaffMember(communityId: string, staff: Omit<CheckInStaff, 'id'>): Promise<CheckInStaff> {
    try {
      const res = await ApiClient.request<{ staff: CheckInStaff }>(
        `/api/v1/communities/${communityId}/staff`,
        {
          method: 'POST',
          body: JSON.stringify(staff),
        }
      );
      if (res?.staff) {
        return res.staff;
      }
    } catch (e) {
      console.log('[COMMUNITY] Backend add staff notice, using local cache:', e);
    }

    // Local fallback
    const stored = await storage.getItem<Record<string, CheckInStaff[]>>(
      STORAGE_KEYS.COMMUNITY_STAFF,
      DEFAULT_STAFF
    );
    const staffList = stored[communityId] || [];
    const newStaff: CheckInStaff = {
      ...staff,
      id: `stf_${Date.now()}`,
    };
    stored[communityId] = [newStaff, ...staffList];
    await storage.setItem(STORAGE_KEYS.COMMUNITY_STAFF, stored);
    return newStaff;
  },

  /**
   * Verifies staff scanner PIN for field scanning without full login.
   */
  async verifyStaffPin(communityId: string, pinCode: string): Promise<boolean> {
    try {
      const res = await ApiClient.request<{ success: boolean }>('/api/v1/communities/verify-pin', {
        method: 'POST',
        body: JSON.stringify({ communityId, pinCode }),
      });
      return res?.success === true;
    } catch {
      // Local check fallback
      const staffList = await this.getStaffMembers(communityId);
      return staffList.some(s => s.pinCode === pinCode && s.active);
    }
  },

  async toggleStaffStatus(communityId: string, staffId: string): Promise<void> {
    const stored = await storage.getItem<Record<string, CheckInStaff[]>>(
      STORAGE_KEYS.COMMUNITY_STAFF,
      DEFAULT_STAFF
    );
    const staffList = stored[communityId] || [];
    const target = staffList.find(s => s.id === staffId);
    if (target) {
      target.active = !target.active;
      await storage.setItem(STORAGE_KEYS.COMMUNITY_STAFF, stored);
    }
  },

  /**
   * Retrieves all clubs/chapters belonging to a community.
   */
  async getCommunityClubs(communityId: string): Promise<CommunityClub[]> {
    const stored = await storage.getItem<Record<string, CommunityClub[]>>(
      STORAGE_KEYS.COMMUNITY_CLUBS,
      DEFAULT_CLUBS
    );
    return stored[communityId] || [];
  },

  /**
   * Creates a new specialized club/chapter under a host community.
   */
  async createCommunityClub(
    communityId: string,
    clubData: Omit<CommunityClub, 'id' | 'communityId' | 'memberCount' | 'createdAt'>
  ): Promise<CommunityClub> {
    const stored = await storage.getItem<Record<string, CommunityClub[]>>(
      STORAGE_KEYS.COMMUNITY_CLUBS,
      DEFAULT_CLUBS
    );
    const clubsList = stored[communityId] || [];
    const newClub: CommunityClub = {
      ...clubData,
      id: `club_${Date.now()}`,
      communityId,
      memberCount: 1,
      createdAt: new Date().toISOString(),
    };
    stored[communityId] = [newClub, ...clubsList];
    await storage.setItem(STORAGE_KEYS.COMMUNITY_CLUBS, stored);
    return newClub;
  },

  /**
   * Deletes a club from a community.
   */
  async deleteCommunityClub(communityId: string, clubId: string): Promise<void> {
    const stored = await storage.getItem<Record<string, CommunityClub[]>>(
      STORAGE_KEYS.COMMUNITY_CLUBS,
      DEFAULT_CLUBS
    );
    const clubsList = stored[communityId] || [];
    stored[communityId] = clubsList.filter(c => c.id !== clubId);
    await storage.setItem(STORAGE_KEYS.COMMUNITY_CLUBS, stored);
  },
};

