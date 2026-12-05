import { AlbumPhoto } from '../types';
import { storage, STORAGE_KEYS } from './storage';
import { ApiClient } from './apiClient';

export const INITIAL_ALBUM_PHOTOS: AlbumPhoto[] = [];

export const albumService = {
  /**
   * Retrieves photos and vault countdown status for an event.
   */
  async getPhotos(eventId: string): Promise<AlbumPhoto[]> {
    try {
      const res = await ApiClient.request<{ data?: { photos: AlbumPhoto[] }; photos?: AlbumPhoto[] }>(
        `/api/v1/albums/${eventId}`
      );
      const fetchedPhotos = res?.data?.photos || res?.photos;
      if (fetchedPhotos && fetchedPhotos.length > 0) {
        return fetchedPhotos;
      }
    } catch {
      // Offline fallback
    }

    const stored = await storage.getItem<AlbumPhoto[]>(STORAGE_KEYS.ALBUM_PHOTOS, []);
    const eventPhotos = stored.filter(p => p.eventId === eventId);
    return eventPhotos;
  },

  /**
   * Uploads photos to the 24-hour Flash Album vault (up to 5 per batch).
   */
  async uploadBatch(
    eventId: string,
    uploaderId: string,
    uploaderName: string,
    uris: string[]
  ): Promise<{ uploaded: AlbumPhoto[]; rejectedCount: number }> {
    const allowedUris = uris.slice(0, 5);
    const rejectedCount = Math.max(0, uris.length - 5);

    try {
      const res = await ApiClient.request<{ data?: { uploaded: AlbumPhoto[] }; uploaded?: AlbumPhoto[] }>(
        `/api/v1/albums/${eventId}/upload`,
        {
          method: 'POST',
          body: JSON.stringify({ uris: allowedUris }),
        }
      );

      const uploadedList = res?.data?.uploaded || res?.uploaded;
      if (uploadedList) {
        const all = await storage.getItem<AlbumPhoto[]>(STORAGE_KEYS.ALBUM_PHOTOS, INITIAL_ALBUM_PHOTOS);
        const updated = [...uploadedList, ...all];
        await storage.setItem(STORAGE_KEYS.ALBUM_PHOTOS, updated);
        return { uploaded: uploadedList, rejectedCount };
      }
    } catch (e) {
      console.log('[ALBUM] Backend album upload notice, using local cache:', e);
    }

    // Local fallback
    const newPhotos: AlbumPhoto[] = allowedUris.map((uri, index) => ({
      id: `photo_${Date.now()}_${index}`,
      eventId,
      uploaderId,
      uploaderName,
      uri,
      timestamp: new Date().toISOString(),
      uploadStatus: 'completed',
    }));

    const all = await storage.getItem<AlbumPhoto[]>(STORAGE_KEYS.ALBUM_PHOTOS, INITIAL_ALBUM_PHOTOS);
    const updated = [...newPhotos, ...all];
    await storage.setItem(STORAGE_KEYS.ALBUM_PHOTOS, updated);

    return { uploaded: newPhotos, rejectedCount };
  },

  /**
   * Deletes photo (uploader or organiser moderation).
   */
  async deletePhoto(photoId: string, eventId: string = ''): Promise<boolean> {
    try {
      await ApiClient.request(`/api/v1/albums/${eventId}/photos/${photoId}`, {
        method: 'DELETE',
      });
    } catch (e) {
      console.log('[ALBUM] Backend photo delete notice, using local cache:', e);
    }

    const all = await storage.getItem<AlbumPhoto[]>(STORAGE_KEYS.ALBUM_PHOTOS, INITIAL_ALBUM_PHOTOS);
    const filtered = all.filter(p => p.id !== photoId);
    await storage.setItem(STORAGE_KEYS.ALBUM_PHOTOS, filtered);
    return true;
  },
};
