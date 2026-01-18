// src/contexts/NotificationContext.tsx
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Notification } from '@/types/notification'; // Use type import

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
  filterByRole: (role: string) => Notification[];
  getUnreadByRole: (role: string) => number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const initialNotifications: Notification[] = [
  // Teacher Notifications
  {
    id: '1',
    title: 'Assignment Due Tomorrow',
    description: 'Calculus homework for Grade 10-A is due tomorrow at 9:00 AM',
    type: 'reminder',
    role: 'teacher',
    priority: 'high',
    read: false,
    timestamp: '2024-01-15T10:30:00',
    category: 'assignment',
    sender: 'System',
    action: { label: 'View Assignment', path: '/teacher/assignments' }
  },
  {
    id: '2',
    title: 'Low Attendance Alert',
    description: 'Grade 11-B has 3 consecutive absences',
    type: 'warning',
    role: 'teacher',
    priority: 'medium',
    read: false,
    timestamp: '2024-01-15T09:15:00',
    category: 'attendance',
    sender: 'Attendance System'
  },
  {
    id: '3',
    title: 'Parent Meeting Scheduled',
    description: 'Meeting with John Smith\'s parents scheduled for Friday 3:00 PM',
    type: 'info',
    role: 'teacher',
    priority: 'low',
    read: true,
    timestamp: '2024-01-14T14:20:00',
    category: 'meeting'
  },

  // Metron Notifications
  {
    id: '4',
    title: 'New Dormitory Assignment',
    description: 'Sarah Johnson has been assigned to Rose Hall, Bed B-204-A',
    type: 'info',
    role: 'metron',
    priority: 'medium',
    read: false,
    timestamp: '2024-01-15T11:45:00',
    category: 'dormitory',
    sender: 'Dormitory System'
  },
  {
    id: '5',
    title: 'Late Check-in Reported',
    description: 'Emma Wilson checked in 45 minutes after curfew',
    type: 'warning',
    role: 'metron',
    priority: 'high',
    read: false,
    timestamp: '2024-01-15T22:30:00',
    category: 'dormitory'
  },
  {
    id: '6',
    title: 'Health Concern Reported',
    description: 'Alice Johnson reported feeling unwell, nurse notified',
    type: 'warning',
    role: 'metron',
    priority: 'high',
    read: true,
    timestamp: '2024-01-14T16:15:00',
    category: 'other',
    sender: 'Health System'
  },

  // Patron Notifications
  {
    id: '7',
    title: 'Disciplinary Incident',
    description: 'Fight reported between two Grade 11 students',
    type: 'error',
    role: 'patron',
    priority: 'high',
    read: false,
    timestamp: '2024-01-15T13:20:00',
    category: 'discipline',
    action: { label: 'View Report', path: '/patron/reports' }
  },
  {
    id: '8',
    title: 'Maintenance Request',
    description: 'Bed maintenance needed in Oak Hall, Room 301',
    type: 'warning',
    role: 'patron',
    priority: 'medium',
    read: false,
    timestamp: '2024-01-15T10:00:00',
    category: 'dormitory',
    sender: 'Facilities'
  },
  {
    id: '9',
    title: 'Activity Registration Deadline',
    description: 'Basketball team registration closes tomorrow',
    type: 'reminder',
    role: 'patron',
    priority: 'medium',
    read: true,
    timestamp: '2024-01-14T09:30:00',
    category: 'other'
  },

  // System Notifications (All roles)
  {
    id: '10',
    title: 'System Maintenance',
    description: 'System will be down for maintenance on Saturday 2:00 AM - 4:00 AM',
    type: 'info',
    role: 'all',
    priority: 'low',
    read: false,
    timestamp: '2024-01-14T18:00:00',
    category: 'system',
    sender: 'IT Department'
  },
  {
    id: '11',
    title: 'New Feature Available',
    description: 'Grade analytics dashboard now available for teachers',
    type: 'success',
    role: 'all',
    priority: 'low',
    read: true,
    timestamp: '2024-01-13T11:00:00',
    category: 'system',
    action: { label: 'Learn More', path: '/updates' }
  }
];

export function NotificationProvider({ 
  children, 
  userRole = 'teacher' 
}: { 
  children: ReactNode; 
  userRole?: string 
}) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter(n => !n.read && (n.role === userRole || n.role === 'all')).length;

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications(prev => prev.filter(notification => 
      notification.role !== userRole && notification.role !== 'all'
    ));
  }, [userRole]);

  const filterByRole = useCallback((role: string) => {
    return notifications.filter(n => n.role === role || n.role === 'all');
  }, [notifications]);

  const getUnreadByRole = useCallback((role: string) => {
    return notifications.filter(n => !n.read && (n.role === role || n.role === 'all')).length;
  }, [notifications]);

  return (
    <NotificationContext.Provider value={{
      notifications: filterByRole(userRole),
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      clearAll,
      filterByRole,
      getUnreadByRole
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}