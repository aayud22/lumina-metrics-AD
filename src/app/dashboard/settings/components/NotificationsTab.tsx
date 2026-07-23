'use client';

import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { Card } from '@/components/ui';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export const NotificationsTab: React.FC = () => {
  const { control } = useFormContext();

  const notificationOptions = [
    {
      id: 'notifyWeeklyDigest',
      title: 'Weekly digest',
      description: 'Receive a weekly overview of your workspace metrics.',
    },
    {
      id: 'notifyNewProject',
      title: 'New project updates',
      description: 'Get notified when a team member creates a new project.',
    },
    {
      id: 'notifyBilling',
      title: 'Billing alerts',
      description: 'Receive alerts about your subscription and API usage limits.',
    },
    {
      id: 'notifyMentions',
      title: 'Mentions and replies',
      description: 'Get alerted in-app when someone mentions you in a comment.',
    }
  ];

  return (
    <Card className="flex flex-col bg-card border-border p-8">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-foreground mb-1">Notification Preferences</h2>
        <p className="text-sm text-muted-foreground">Choose what we get in touch with you about.</p>
      </div>

      <div className="flex flex-col gap-4">
        {notificationOptions.map((option) => (
          <div key={option.id} className="flex items-center justify-between p-5 border border-border rounded-xl bg-transparent">
            <div className="flex flex-col gap-1 pr-4">
              <Label htmlFor={option.id} className="text-15 font-bold text-foreground cursor-pointer">
                {option.title}
              </Label>
              <p className="text-sm text-muted-foreground">
                {option.description}
              </p>
            </div>
            <Controller
              name={option.id}
              control={control}
              render={({ field }) => (
                <Switch
                  id={option.id}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="data-[state=checked]:bg-indigo-500"
                />
              )}
            />
          </div>
        ))}
      </div>
    </Card>
  );
};
