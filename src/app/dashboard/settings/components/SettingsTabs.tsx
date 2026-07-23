'use client';

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileTab } from './ProfileTab';
import { SecurityTab } from './SecurityTab';
import { NotificationsTab } from './NotificationsTab';
import { ApiKeysTab } from './ApiKeysTab';
import { AppearanceTab } from './AppearanceTab';

export function SettingsTabs() {
  const triggerClasses = "px-0 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-btn-accent data-[state=active]:bg-transparent hover:bg-transparent transition-all text-muted-foreground hover:text-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none w-auto whitespace-nowrap font-medium text-sm cursor-pointer";

  return (
    <Tabs defaultValue="profile" className="flex flex-col w-full items-start gap-6">
      <TabsList className="flex flex-row h-auto bg-transparent p-0 gap-8 border-b border-border w-full overflow-x-auto justify-start rounded-none hide-scrollbar">
        
        <TabsTrigger value="profile" className={triggerClasses}>
          Profile
        </TabsTrigger>

        <TabsTrigger value="security" className={triggerClasses}>
          Security
        </TabsTrigger>

        <TabsTrigger value="notifications" className={triggerClasses}>
          Notifications
        </TabsTrigger>

        <TabsTrigger value="api-keys" className={triggerClasses}>
          API Keys
        </TabsTrigger>

        <TabsTrigger value="appearance" className={triggerClasses}>
          Appearance
        </TabsTrigger>

      </TabsList>

      <div className="w-full">
        <TabsContent value="profile" className="mt-0 focus-visible:outline-none focus-visible:ring-0 ring-offset-transparent">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="security" className="mt-0 focus-visible:outline-none focus-visible:ring-0 ring-offset-transparent">
          <SecurityTab />
        </TabsContent>
        <TabsContent value="notifications" className="mt-0 focus-visible:outline-none focus-visible:ring-0 ring-offset-transparent">
          <NotificationsTab />
        </TabsContent>
        <TabsContent value="api-keys" className="mt-0 focus-visible:outline-none focus-visible:ring-0 ring-offset-transparent">
          <ApiKeysTab />
        </TabsContent>
        <TabsContent value="appearance" className="mt-0 focus-visible:outline-none focus-visible:ring-0 ring-offset-transparent">
          <AppearanceTab />
        </TabsContent>
      </div>
    </Tabs>
  );
}
