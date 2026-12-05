import { Shoe, ShoeRunLog } from '../types';
import { storage, STORAGE_KEYS } from './storage';
import { ApiClient } from './apiClient';

export const shoeService = {
  /**
   * Retrieves all shoes from backend or local storage cache.
   */
  async getShoes(): Promise<Shoe[]> {
    try {
      const res = await ApiClient.request<{ shoes: Shoe[] }>('/api/v1/shoes');
      if (res?.shoes && res.shoes.length > 0) {
        await storage.setItem(STORAGE_KEYS.SHOES, res.shoes);
        return res.shoes;
      }
    } catch {
      // Offline fallback
    }

    const cached = await storage.getItem<Shoe[]>(STORAGE_KEYS.SHOES, []);
    return cached || [];
  },

  async getCurrentShoe(): Promise<Shoe | undefined> {
    const shoes = await this.getShoes();
    return shoes.find(s => s.isCurrent) || shoes[0];
  },

  /**
   * Adds new shoe pair to athlete locker.
   */
  async addShoe(data: Omit<Shoe, 'id' | 'isCurrent' | 'runs'> & { isCurrent?: boolean }): Promise<Shoe> {
    try {
      const res = await ApiClient.request<{ shoe: Shoe }>('/api/v1/shoes', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      if (res?.shoe) {
        const shoes = await this.getShoes();
        const updated = [res.shoe, ...shoes];
        await storage.setItem(STORAGE_KEYS.SHOES, updated);
        return res.shoe;
      }
    } catch (e) {
      console.log('[SHOES] Backend shoe creation notice, using local cache:', e);
    }

    // Local fallback
    const shoes = await this.getShoes();
    const shouldBeCurrent = data.isCurrent ?? (shoes.length === 0);
    const newShoe: Shoe = {
      ...data,
      id: `shoe_${Date.now()}`,
      isCurrent: shouldBeCurrent,
      runs: [],
    };

    let updated = [newShoe, ...shoes];
    if (shouldBeCurrent) {
      updated = updated.map(s => (s.id === newShoe.id ? s : { ...s, isCurrent: false }));
    }
    await storage.setItem(STORAGE_KEYS.SHOES, updated);
    return newShoe;
  },

  /**
   * Sets primary running pair.
   */
  async setCurrentShoe(shoeId: string): Promise<void> {
    try {
      await ApiClient.request(`/api/v1/shoes/${shoeId}/current`, { method: 'PUT' });
    } catch (e) {
      console.log('[SHOES] Backend set current shoe notice, using local cache:', e);
    }

    const shoes = await this.getShoes();
    const updated = shoes.map(s => ({
      ...s,
      isCurrent: s.id === shoeId,
    }));
    await storage.setItem(STORAGE_KEYS.SHOES, updated);
  },

  /**
   * Logs mileage on shoe and updates odometer.
   */
  async logRun(shoeId: string, run: Omit<ShoeRunLog, 'id'>): Promise<Shoe | undefined> {
    try {
      const res = await ApiClient.request<{ shoe: Shoe }>(`/api/v1/shoes/${shoeId}/runs`, {
        method: 'POST',
        body: JSON.stringify(run),
      });
      if (res?.shoe) {
        const shoes = await this.getShoes();
        const updated = shoes.map(s => (s.id === shoeId ? res.shoe : s));
        await storage.setItem(STORAGE_KEYS.SHOES, updated);
        return res.shoe;
      }
    } catch (e) {
      console.log('[SHOES] Backend log run notice, using local cache:', e);
    }

    // Local fallback
    const shoes = await this.getShoes();
    const index = shoes.findIndex(s => s.id === shoeId);
    if (index === -1) return undefined;

    const distanceKmToAdd = run.unit === 'Miles' ? run.distance * 1.60934 : run.distance;
    const newRun: ShoeRunLog = {
      ...run,
      id: `run_${Date.now()}`,
    };

    const updatedShoe: Shoe = {
      ...shoes[index],
      distanceKm: Math.round((shoes[index].distanceKm + distanceKmToAdd) * 10) / 10,
      runs: [newRun, ...(shoes[index].runs || [])],
    };

    shoes[index] = updatedShoe;
    await storage.setItem(STORAGE_KEYS.SHOES, shoes);
    return updatedShoe;
  },

  /**
   * Deletes shoe from locker.
   */
  async deleteShoe(shoeId: string): Promise<void> {
    try {
      await ApiClient.request(`/api/v1/shoes/${shoeId}`, { method: 'DELETE' });
    } catch (e) {
      console.log('[SHOES] Backend delete shoe notice, using local cache:', e);
    }

    const shoes = await this.getShoes();
    let updated = shoes.filter(s => s.id !== shoeId);
    if (updated.length > 0 && !updated.some(s => s.isCurrent)) {
      updated[0].isCurrent = true;
    }
    await storage.setItem(STORAGE_KEYS.SHOES, updated);
  },
};
