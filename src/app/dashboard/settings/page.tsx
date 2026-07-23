'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, FormProvider } from 'react-hook-form';
import { SettingsSkeleton } from '@/components/dashboard/skeletons';
import { SettingsTabs } from './components/SettingsTabs';
import { settingsSchema, SettingsFormValues, defaultSettingsValues } from './settings.schema';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const SettingsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const methods = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettingsValues,
  });

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch(API_ENDPOINTS.profile);
        if (res.ok) {
          const data = await res.json();
          methods.reset({
            fullName: data.fullName || defaultSettingsValues.fullName,
            email: data.email || defaultSettingsValues.email,
            jobTitle: data.jobTitle || defaultSettingsValues.jobTitle,
            bio: data.bio || defaultSettingsValues.bio,
            phoneNumber: data.phoneNumber || defaultSettingsValues.phoneNumber,
            timezone: data.timezone || defaultSettingsValues.timezone,
            notifyWeeklyDigest: defaultSettingsValues.notifyWeeklyDigest,
            notifyNewProject: defaultSettingsValues.notifyNewProject,
            notifyBilling: defaultSettingsValues.notifyBilling,
            notifyMentions: defaultSettingsValues.notifyMentions,
            compactMode: defaultSettingsValues.compactMode,
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
          });
        }
      } catch {
        // Keep using default values on error
      } finally {
        setIsLoading(false);
      }
    }
    fetchProfile();
  }, [methods]);

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  const onSubmit = async (data: SettingsFormValues) => {
    try {
      const res = await fetch(API_ENDPOINTS.profile, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success('Settings saved successfully.');
      } else {
        toast.error('Failed to save settings.');
      }
    } catch {
      toast.error('Failed to save settings.');
    }
  };

  const handleCancel = () => {
    methods.reset();
    toast('Changes discarded.', { icon: 'ℹ️' });
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col h-full w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col gap-1 mb-8">
          <h1 className="text-28 font-bold tracking-tight text-foreground">
            Settings
          </h1>
          <p className="text-muted-foreground text-15">
            Manage your account preferences and personal information.
          </p>
        </div>

        {/* Content */}
        <SettingsTabs />
        
        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-4 mt-8 pt-6">
          <Button 
            type="button"
            variant="ghost" 
            onClick={handleCancel}
            className="text-2xs font-bold text-muted-foreground hover:text-foreground hover:bg-muted uppercase tracking-wider h-10 px-6 rounded-lg transition-colors"
          >
            Cancel
          </Button>
          <Button 
            type="submit"
            className="bg-btn-accent hover:bg-btn-accent-hover text-btn-accent-foreground text-2xs font-bold uppercase tracking-wider h-10 px-8 rounded-lg shadow-sm transition-colors"
          >
            Save Changes
          </Button>
        </div>

      </form>
    </FormProvider>
  );
};

export default SettingsPage;
