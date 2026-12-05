import { AltEvent, PacePal, Ticket, TicketTypeOption } from '../types';
import { storage, STORAGE_KEYS } from './storage';
import { ApiClient } from './apiClient';
import { generateSafeTicketQrPayload, isTicketExpired } from '../utils/ticketQr';

export interface PurchaseTicketParams {
  event: AltEvent;
  ticketType: TicketTypeOption;
  selectedLevel: string; // belongs to the ticket!
  pacePalId?: string;
  pacePalName?: string;
  nameVisibility: boolean; // Show my name to other attendees
  userId: string;
  signatureRecordId?: string;
  signatureSvg?: string;
  waiverFingerprint?: string;
  waiverVersion?: string;
  userPhone?: string;
}

export const ticketService = {
  /**
   * Retrieves all passes owned by attendee from backend or local cache.
   * Automatically synchronizes expiration status based on event date & time.
   */
  async getTickets(): Promise<Ticket[]> {
    const cachedTickets = await storage.getItem<Ticket[]>(STORAGE_KEYS.TICKETS, []);
    let rawTickets: Ticket[] = [];
    const token = await ApiClient.getAccessToken();
    if (token) {
      try {
        const res = await ApiClient.request<{ tickets: Ticket[] }>('/api/v1/tickets/my-tickets');
        if (res?.tickets) {
          const ticketsById = new Map(cachedTickets.map((ticket) => [ticket.id, ticket]));
          res.tickets.forEach((ticket) => ticketsById.set(ticket.id, ticket));
          rawTickets = Array.from(ticketsById.values());
        }
      } catch {
        // Offline fallback
      }
    }

    if (rawTickets.length === 0) {
      rawTickets = cachedTickets;
    }

    // Evaluate date & time expiration for every ticket
    const updated = rawTickets.map((t) => {
      const expired = isTicketExpired(t);
      if (expired && t.status !== 'past') {
        return { ...t, status: 'past' as const };
      } else if (!expired && t.status === 'past') {
        return { ...t, status: 'active' as const };
      }
      return t;
    });

    await storage.setItem(STORAGE_KEYS.TICKETS, updated);
    return updated;
  },

  /**
   * Persists a ticket returned by successful server-side payment verification.
   */
  async saveVerifiedTicket(ticket: Ticket): Promise<void> {
    if (!ticket?.id) {
      throw new Error('Cannot save the verified ticket because it has no ticket ID.');
    }

    const currentTickets = await storage.getItem<Ticket[]>(STORAGE_KEYS.TICKETS, []);
    const updated = [ticket, ...currentTickets.filter((savedTicket) => savedTicket.id !== ticket.id)];
    await storage.setItem(STORAGE_KEYS.TICKETS, updated);

    const savedTickets = await storage.getItem<Ticket[]>(STORAGE_KEYS.TICKETS, []);
    if (!savedTickets.some((savedTicket) => savedTicket.id === ticket.id)) {
      throw new Error('The verified ticket could not be saved on this device.');
    }
  },

  /**
   * Retrieves single ticket by ID.
   */
  async getTicketById(id: string): Promise<Ticket | undefined> {
    try {
      const res = await ApiClient.request<{ ticket: Ticket }>(`/api/v1/tickets/${id}`);
      if (res?.ticket) return res.ticket;
    } catch {
      // Offline fallback
    }

    const tickets = await this.getTickets();
    return tickets.find(t => t.id === id);
  },

  async getEventTickets(eventId: string): Promise<Ticket[]> {
    let backendTickets: Ticket[] = [];
    try {
      const res = await ApiClient.request<{ tickets: Ticket[] }>(`/api/v1/tickets/event/${eventId}`);
      if (res?.tickets) {
        backendTickets = res.tickets;
      }
    } catch (err) {
      console.warn('[TICKETS] Failed to fetch event tickets from backend:', err);
    }

    const local = await storage.getItem<Ticket[]>(STORAGE_KEYS.TICKETS, []);
    const localEventTickets = local.filter(t => t.eventId === eventId);

    const ticketMap = new Map<string, Ticket>();
    localEventTickets.forEach(t => ticketMap.set(t.id, t));
    backendTickets.forEach(t => ticketMap.set(t.id, t));

    return Array.from(ticketMap.values());
  },


  /**
   * Purchases/reserves pass with safe non-confidential cryptographic QR code.
   */
  async purchaseTicket(params: PurchaseTicketParams): Promise<Ticket> {
    const randomTicketNumber = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `ALT-TK-${randomTicketNumber}`;

    // Generate safe, non-confidential QR code payload with exact event completion expiration
    const safeQrCode = generateSafeTicketQrPayload({
      ticketId,
      eventId: params.event.id,
      eventTitle: params.event.title,
      locationCity: params.event.locationCity,
      eventDate: params.event.date,
      eventTime: params.event.time,
      duration: params.event.duration || '3 HR',
      ticketTypeName: params.ticketType.name,
      selectedLevel: params.selectedLevel,
    });

    const res = await ApiClient.request<{ ticket: Ticket }>('/api/v1/tickets/book', {
      method: 'POST',
      body: JSON.stringify({
        eventId: params.event.id,
        ticketTypeId: params.ticketType.id,
        selectedLevel: params.selectedLevel,
        pacePalId: params.pacePalId,
        pacePalName: params.pacePalName,
        nameVisibility: params.nameVisibility,
        signatureRecordId: params.signatureRecordId || 'sig_verified',
        signatureSvg: params.signatureSvg || 'M0,0',
        waiverFingerprint: params.waiverFingerprint || '',
        waiverVersion: params.waiverVersion || '3.0',
        userPhone: params.userPhone,
      }),
    });

    if (!res?.ticket) {
      throw new Error('Ticket booking failed: No ticket returned from server.');
    }

    // Ensure ticket includes safe QR payload
    const enriched: Ticket = {
      ...res.ticket,
      qrCode: res.ticket.qrCode || safeQrCode,
    };
    const currentTickets = await storage.getItem<Ticket[]>(STORAGE_KEYS.TICKETS, []);
    const updated = [enriched, ...currentTickets.filter(t => t.id !== enriched.id)];
    await storage.setItem(STORAGE_KEYS.TICKETS, updated);
    return enriched;
  },

  /**
   * Retrieves PacePals for an event with privacy masking applied.
   */
  async getPacePals(eventId: string): Promise<PacePal[]> {
    try {
      const res = await ApiClient.request<{ pacePals: PacePal[] }>(
        `/api/v1/tickets/pacepals/${eventId}`
      );
      if (res?.pacePals) return res.pacePals;
    } catch {
      // Offline fallback
    }
    return [];
  },

  async markCheckedIn(ticketId: string): Promise<Ticket | undefined> {
    const tickets = await this.getTickets();
    const index = tickets.findIndex(t => t.id === ticketId);
    if (index === -1) return undefined;

    tickets[index] = {
      ...tickets[index],
      status: 'checked_in',
      checkedInAt: new Date().toISOString(),
    };
    await storage.setItem(STORAGE_KEYS.TICKETS, tickets);
    return tickets[index];
  },

  async markWaiverSigned(ticketId: string, waiverVersion: string): Promise<Ticket | undefined> {
    const tickets = await this.getTickets();
    const index = tickets.findIndex(t => t.id === ticketId);
    if (index === -1) return undefined;

    tickets[index] = {
      ...tickets[index],
      waiverSigned: true,
      waiverSignedAt: new Date().toISOString(),
      waiverVersion,
    };
    await storage.setItem(STORAGE_KEYS.TICKETS, tickets);
    return tickets[index];
  },
};
