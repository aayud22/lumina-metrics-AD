'use client';

import { useState } from 'react';
import {
  Button,
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui';
import { Bell, Check, Trash2 } from 'lucide-react';

import { mockNotifications, MockNotification } from '@/lib/mockData';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';

export const NotificationsDropdown = () => {
  const [notifications, setNotifications] =
    useState<MockNotification[]>(mockNotifications);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
    setIsClearModalOpen(false);
  };

  return (
    <>
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-10 w-10 rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-destructive border-2 border-background">
              <span className="sr-only">
                {unreadCount} unread notifications
              </span>
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between p-4">
          <DropdownMenuLabel className="p-0 font-semibold text-lg">
            Notifications
          </DropdownMenuLabel>
          {unreadCount > 0 && (
            <span className="text-xs font-medium text-muted-foreground">
              {unreadCount} unread
            </span>
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />

        <div className="max-h-75 overflow-y-auto custom-scrollbar">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <Bell className="h-8 w-8 text-muted-foreground/50 mb-3" />
              <p className="text-sm font-medium text-foreground">
                You&apos;re all caught up!
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Check back later for new notifications.
              </p>
            </div>
          ) : (
            <DropdownMenuGroup>
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex flex-col gap-1 p-4 border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors cursor-pointer ${!notification.read ? 'bg-primary/5' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex justify-between items-start gap-2">
                    <p
                      className={`text-sm font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}
                    >
                      {notification.title}
                    </p>
                    {!notification.read && (
                      <span className="flex h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {notification.message}
                  </p>
                  <p className="text-3xs text-muted-foreground font-medium mt-1 uppercase">
                    {notification.time}
                  </p>
                </div>
              ))}
            </DropdownMenuGroup>
          )}
        </div>

        <DropdownMenuSeparator className="m-0" />
        <div className="p-2 flex items-center justify-between gap-2 bg-muted/20">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-xs"
            onClick={markAllAsRead}
            disabled={unreadCount === 0 || notifications.length === 0}
          >
            <Check className="mr-2 h-3 w-3" />
            Mark all read
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => setIsClearModalOpen(true)}
            disabled={notifications.length === 0}
          >
            <Trash2 className="mr-2 h-3 w-3" />
            Clear
          </Button>
        </div>
      </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDeleteModal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        onConfirm={clearNotifications}
        title="Clear Notifications"
        message="Are you sure you want to clear all notifications? This action cannot be undone."
      />
    </>
  );
};
