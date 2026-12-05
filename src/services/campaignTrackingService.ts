import AsyncStorage from '@react-native-async-storage/async-storage';
import { buildPublicRsvpUrl } from './instagramService';

export type TrackingChannelType =
  | 'ig_bio'
  | 'ig_story'
  | 'ig_reel'
  | 'whatsapp'
  | 'altcrew_feature';

export interface CampaignChannelStats {
  channel: TrackingChannelType;
  label: string;
  subLabel: string;
  iconName: string;
  iconColor: string;
  url: string;
  views: number;
  rsvps: number;
  conversionRate: number; // e.g. 24.5%
  lastActive: string;
}

export interface EventCampaignReport {
  eventId: string;
  eventTitle: string;
  publicBaseUrl: string;
  channels: CampaignChannelStats[];
  totalViews: number;
  totalRsvps: number;
  overallConversionRate: number;
  topPerformingChannel: CampaignChannelStats | null;
}

const STORAGE_KEY_PREFIX = '@altcrew_campaign_stats_';

// Initial baseline mock data generator for an event
const createDefaultStats = (eventId: string, eventTitle: string): CampaignChannelStats[] => {
  const isFeatured = eventId === 'ev_1' || eventId === '1';

  return [
    {
      channel: 'ig_story',
      label: 'Instagram Story',
      subLabel: 'Link sticker & 24h story post',
      iconName: 'logo-instagram',
      iconColor: '#E1306C',
      url: buildPublicRsvpUrl(eventTitle, 'ig_story'),
      views: isFeatured ? 342 : 124,
      rsvps: isFeatured ? 68 : 28,
      conversionRate: isFeatured ? 19.9 : 22.6,
      lastActive: '12m ago',
    },
    {
      channel: 'ig_bio',
      label: 'Instagram Bio',
      subLabel: 'Permanent bio link in profile',
      iconName: 'link-outline',
      iconColor: '#C13584',
      url: buildPublicRsvpUrl(eventTitle, 'ig_bio'),
      views: isFeatured ? 188 : 74,
      rsvps: isFeatured ? 42 : 18,
      conversionRate: isFeatured ? 22.3 : 24.3,
      lastActive: '2h ago',
    },
    {
      channel: 'ig_reel',
      label: 'Instagram Reel',
      subLabel: 'Route preview & athlete hype reel',
      iconName: 'videocam-outline',
      iconColor: '#833AB4',
      url: buildPublicRsvpUrl(eventTitle, 'ig_reel'),
      views: isFeatured ? 512 : 190,
      rsvps: isFeatured ? 74 : 31,
      conversionRate: isFeatured ? 14.5 : 16.3,
      lastActive: '45m ago',
    },
    {
      channel: 'whatsapp',
      label: 'WhatsApp Broadcast',
      subLabel: 'Direct crew group & DM broadcast',
      iconName: 'logo-whatsapp',
      iconColor: '#25D366',
      url: buildPublicRsvpUrl(eventTitle, 'whatsapp'),
      views: isFeatured ? 114 : 52,
      rsvps: isFeatured ? 53 : 24,
      conversionRate: isFeatured ? 46.5 : 46.2,
      lastActive: '5m ago',
    },
    {
      channel: 'altcrew_feature',
      label: '@altcrew_app Feature',
      subLabel: 'Official Altcrew Instagram repost & credit',
      iconName: 'flame-outline',
      iconColor: '#FF5500',
      url: buildPublicRsvpUrl(eventTitle, 'altcrew_feature'),
      views: isFeatured ? 640 : 210,
      rsvps: isFeatured ? 98 : 39,
      conversionRate: isFeatured ? 15.3 : 18.6,
      lastActive: 'Just now',
    },
  ];
};

class CampaignTrackingService {
  /**
   * Retrieves full campaign analytics report for a specific event
   */
  async getEventCampaignReport(
    eventId: string,
    eventTitle: string
  ): Promise<EventCampaignReport> {
    try {
      const key = `${STORAGE_KEY_PREFIX}${eventId}`;
      const saved = await AsyncStorage.getItem(key);
      let channels: CampaignChannelStats[];

      if (saved) {
        channels = JSON.parse(saved);
        // Refresh URLs with current title in case title changed
        channels = channels.map((c) => ({
          ...c,
          url: buildPublicRsvpUrl(eventTitle, c.channel),
        }));
      } else {
        channels = createDefaultStats(eventId, eventTitle);
        await AsyncStorage.setItem(key, JSON.stringify(channels));
      }

      // Compute aggregates
      let totalViews = 0;
      let totalRsvps = 0;
      let topPerformingChannel: CampaignChannelStats | null = null;
      let highestRate = -1;

      channels.forEach((c) => {
        totalViews += c.views;
        totalRsvps += c.rsvps;
        const rate = c.views > 0 ? (c.rsvps / c.views) * 100 : 0;
        c.conversionRate = Number(rate.toFixed(1));

        if (c.conversionRate > highestRate && c.views > 0) {
          highestRate = c.conversionRate;
          topPerformingChannel = c;
        }
      });

      const overallConversionRate =
        totalViews > 0 ? Number(((totalRsvps / totalViews) * 100).toFixed(1)) : 0;

      return {
        eventId,
        eventTitle,
        publicBaseUrl: buildPublicRsvpUrl(eventTitle),
        channels,
        totalViews,
        totalRsvps,
        overallConversionRate,
        topPerformingChannel,
      };
    } catch (err) {
      console.log('[CAMPAIGN] Error loading campaign report:', err);
      const channels = createDefaultStats(eventId, eventTitle);
      return {
        eventId,
        eventTitle,
        publicBaseUrl: buildPublicRsvpUrl(eventTitle),
        channels,
        totalViews: channels.reduce((a, b) => a + b.views, 0),
        totalRsvps: channels.reduce((a, b) => a + b.rsvps, 0),
        overallConversionRate: 21.4,
        topPerformingChannel: channels[3], // WhatsApp
      };
    }
  }

  /**
   * Records a link click / view for a specific channel
   */
  async recordLinkView(eventId: string, channel: TrackingChannelType): Promise<void> {
    try {
      const key = `${STORAGE_KEY_PREFIX}${eventId}`;
      const saved = await AsyncStorage.getItem(key);
      if (!saved) return;
      const channels: CampaignChannelStats[] = JSON.parse(saved);
      const target = channels.find((c) => c.channel === channel);
      if (target) {
        target.views += 1;
        target.conversionRate = Number(((target.rsvps / target.views) * 100).toFixed(1));
        target.lastActive = 'Just now';
        await AsyncStorage.setItem(key, JSON.stringify(channels));
      }
    } catch (err) {
      console.log('[CAMPAIGN] Error recording view:', err);
    }
  }

  /**
   * Records a confirmed RSVP converted from a specific channel
   */
  async recordLinkRsvp(eventId: string, channel: TrackingChannelType): Promise<void> {
    try {
      const key = `${STORAGE_KEY_PREFIX}${eventId}`;
      const saved = await AsyncStorage.getItem(key);
      if (!saved) return;
      const channels: CampaignChannelStats[] = JSON.parse(saved);
      const target = channels.find((c) => c.channel === channel);
      if (target) {
        target.rsvps += 1;
        target.views = Math.max(target.views, target.rsvps);
        target.conversionRate = Number(((target.rsvps / target.views) * 100).toFixed(1));
        target.lastActive = 'Just now';
        await AsyncStorage.setItem(key, JSON.stringify(channels));
      }
    } catch (err) {
      console.log('[CAMPAIGN] Error recording RSVP:', err);
    }
  }
}

export const campaignTrackingService = new CampaignTrackingService();
