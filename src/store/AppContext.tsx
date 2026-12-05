import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ActivityType, AltEvent, Ticket, User, UserLocation, UserRole, AppNotification } from '../types';
import { storage, STORAGE_KEYS } from '../services/storage';
import { checkinService } from '../services/checkinService';
import { ticketService } from '../services/ticketService';
import { eventService } from '../services/eventService';
import { authService } from '../services/authService';
import { notificationService } from '../services/notificationService';

interface AppContextType {
  user: User | null;
  userLocation: UserLocation | null;
  selectedDateFilter: string | null;
  isAuthenticated: boolean;
  role: UserRole;
  isOnline: boolean;
  offlineQueueCount: number;
  tickets: Ticket[];
  events: AltEvent[];
  activeTicket: Ticket | null;
  selectedEvent: AltEvent | null;
  setRole: (role: UserRole) => void;
  setUserLocation: (location: UserLocation) => Promise<void>;
  setSelectedDateFilter: (date: string | null) => void;
  setIsOnline: (online: boolean) => void;
  toggleNetworkSimulation: () => void;
  login: (contact: string) => Promise<void>;
  signup: (name: string, contact: string, interests: ActivityType[]) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  deleteAccount: () => Promise<void>;
  refreshTickets: () => Promise<void>;
  saveTicket: (ticket: Ticket) => Promise<void>;
  refreshEvents: () => Promise<void>;
  syncQueue: () => Promise<{ syncedCount: number; remainingCount: number }>;
  setActiveTicket: (t: Ticket | null) => void;
  setSelectedEvent: (e: AltEvent | null) => void;
  notifications: AppNotification[];
  unreadNotifCount: number;
  markNotificationAsRead: (id: string) => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userLocation, setUserLocationState] = useState<UserLocation | null>(null);
  const [selectedDateFilter, setSelectedDateFilter] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [role, setRoleState] = useState<UserRole>('attendee');
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [offlineQueueCount, setOfflineQueueCount] = useState<number>(0);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [events, setEvents] = useState<AltEvent[]>([]);
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<AltEvent | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadNotifCount, setUnreadNotifCount] = useState<number>(0);

  useEffect(() => {
    loadInitialData();
    const unsubscribe = notificationService.subscribe((list) => {
      setNotifications(list);
      setUnreadNotifCount(list.filter((n) => !n.read).length);
    });
    return () => unsubscribe();
  }, []);

  const loadInitialData = async () => {
    // Purge old local storage cache once to guarantee clean, fresh start with zero dummy data
    const isPurged = await storage.getItem<string | null>('@altcrew_fresh_start_v6', null);
    if (!isPurged) {
      await storage.clear();
      await storage.setItem('@altcrew_fresh_start_v6', 'true');
    }

    const savedUser = await storage.getItem<User | null>(STORAGE_KEYS.USER, null);
    if (savedUser) {
      setUser(savedUser);
      setIsAuthenticated(true);
      if (savedUser.location) {
        setUserLocationState(savedUser.location);
      }
    }
    const savedLocation = await storage.getItem<UserLocation | null>(STORAGE_KEYS.LOCATION, null);
    if (savedLocation) {
      setUserLocationState(savedLocation);
    }
    const savedRole = await storage.getItem<UserRole>(STORAGE_KEYS.ROLE, 'attendee');
    setRoleState(savedRole);

    await refreshEvents();
    await refreshTickets();
    await refreshNotifications();
    await updateQueueCount();
  };

  const updateQueueCount = async () => {
    const queue = await checkinService.getOfflineQueue();
    setOfflineQueueCount(queue.filter(q => !q.synced).length);
  };

  const setRole = async (newRole: UserRole) => {
    setRoleState(newRole);
    await storage.setItem(STORAGE_KEYS.ROLE, newRole);
  };

  const toggleNetworkSimulation = () => {
    setIsOnline(prev => !prev);
  };

  const refreshTickets = async () => {
    const loaded = await ticketService.getTickets();
    setTickets(loaded);
  };

  const saveTicket = async (ticket: Ticket) => {
    await ticketService.saveVerifiedTicket(ticket);
    setTickets((current) => [
      ticket,
      ...current.filter((savedTicket) => savedTicket.id !== ticket.id),
    ]);
  };

  const refreshEvents = async () => {
    const loaded = await eventService.getEvents();
    setEvents(loaded);
  };

  const login = async (contact: string) => {
    const isEmail = contact.includes('@');
    try {
      const res = await authService.verifyOtp(
        contact,
        isEmail ? 'email' : 'phone',
        '123456',
        isEmail ? contact.split('@')[0] : 'AltCrew Athlete'
      );
      setUser(res.user);
      setIsAuthenticated(true);
    } catch {
      const fallbackUser: User = {
        id: `usr_${Date.now()}`,
        name: isEmail ? contact.split('@')[0] : 'AltCrew Athlete',
        email: isEmail ? contact : undefined,
        phone: !isEmail ? contact : undefined,
        activityInterests: ['Running', 'Trail Running'],
        defaultNameVisibility: true,
        role: 'attendee',
        createdAt: new Date().toISOString(),
      };
      setUser(fallbackUser);
      setIsAuthenticated(true);
      await storage.setItem(STORAGE_KEYS.USER, fallbackUser);
    }

    try {
      await refreshEvents();
      await refreshTickets();
      await refreshNotifications();
    } catch { }
  };

  const signup = async (name: string, contact: string, interests: ActivityType[]) => {
    const isEmail = contact.includes('@');
    try {
      const res = await authService.verifyOtp(
        contact,
        isEmail ? 'email' : 'phone',
        '123456',
        name,
        'attendee',
        interests
      );
      setUser(res.user);
      setIsAuthenticated(true);
    } catch {
      const newUser: User = {
        id: `usr_${Date.now()}`,
        name,
        email: isEmail ? contact : undefined,
        phone: !isEmail ? contact : undefined,
        activityInterests: interests,
        defaultNameVisibility: true,
        role: 'attendee',
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      setIsAuthenticated(true);
      await storage.setItem(STORAGE_KEYS.USER, newUser);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    const defaultUser: User = {
      id: `usr_${Date.now()}`,
      name: 'Athlete',
      phone: '9515233587',
      email: 'athlete@altcrew.app',
      activityInterests: ['Running'],
      defaultNameVisibility: true,
      role: 'attendee',
      createdAt: new Date().toISOString(),
    };
    const base = user || defaultUser;
    const updated = { ...base, ...updates };
    setUser(updated);
    await storage.setItem(STORAGE_KEYS.USER, updated);
    authService.updateProfile(updates).catch(() => { });
  };

  const deleteAccount = async () => {
    await authService.deleteAccount();
    setUser(null);
    setIsAuthenticated(false);
    setTickets([]);
  };

  const syncQueue = async () => {
    const res = await checkinService.syncOfflineQueue();
    await updateQueueCount();
    await refreshTickets();
    return res;
  };

  const setUserLocation = async (loc: UserLocation) => {
    setUserLocationState(loc);
    await storage.setItem(STORAGE_KEYS.LOCATION, loc);
    if (user) {
      await updateProfile({ location: loc });
    }
  };

  const refreshNotifications = async () => {
    const loaded = await notificationService.getNotifications();
    setNotifications(loaded);
    setUnreadNotifCount(loaded.filter((n) => !n.read).length);
  };

  const markNotificationAsRead = async (id: string) => {
    await notificationService.markAsRead(id);
  };

  const markAllNotificationsAsRead = async () => {
    await notificationService.markAllAsRead();
  };

  return (
    <AppContext.Provider
      value={{
        user,
        userLocation,
        selectedDateFilter,
        isAuthenticated,
        role,
        isOnline,
        offlineQueueCount,
        tickets,
        events,
        activeTicket,
        selectedEvent,
        setRole,
        setUserLocation,
        setSelectedDateFilter,
        setIsOnline,
        toggleNetworkSimulation,
        login,
        signup,
        updateProfile,
        deleteAccount,
        refreshTickets,
        saveTicket,
        refreshEvents,
        syncQueue,
        setActiveTicket,
        setSelectedEvent,
        notifications,
        unreadNotifCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        refreshNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
