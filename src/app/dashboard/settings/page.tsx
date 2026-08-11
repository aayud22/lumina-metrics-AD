'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, FormProvider } from 'react-hook-form';
import { SettingsSkeleton } from '@/components/dashboard/skeletons';
import { SettingsTabs } from './components/SettingsTabs';
import { settingsSchema, SettingsFormValues, defaultSettingsValues } from './settings.schema';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const SettingsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const methods = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettingsValues,
  });

  useEffect(() => {
    let cancelled = false;

    fetch(API_ENDPOINTS.profile)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load profile');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          methods.reset({
            fullName: data.fullName || '',
            email: data.email || '',
            jobTitle: data.jobTitle || '',
            bio: data.bio || '',
            phoneNumber: data.phoneNumber || '',
            timezone: data.timezone || defaultSettingsValues.timezone,
            notifyWeeklyDigest: data.notifyWeeklyDigest !== undefined ? data.notifyWeeklyDigest : true,
            notifyNewProject: data.notifyNewProject !== undefined ? data.notifyNewProject : true,
            notifyBilling: data.notifyBilling !== undefined ? data.notifyBilling : true,
            notifyMentions: data.notifyMentions !== undefined ? data.notifyMentions : true,
            compactMode: data.compactMode !== undefined ? data.compactMode : false,
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
          });
        }
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [methods]);

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  if (hasError) {
    return (
      <div className="flex flex-col h-full w-full max-w-7xl mx-auto">
        <div className="flex flex-col gap-1 mb-8">
          <h1 className="text-28 font-bold tracking-tight text-foreground">
            Settings
          </h1>
          <p className="text-muted-foreground text-15">
            Manage your account preferences and personal information.
          </p>
        </div>
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load settings"
            description="We could not load your profile. Please try again."
            onRetry={() => {
              setIsLoading(true);
              setHasError(false);
              fetch(API_ENDPOINTS.profile)
                .then((res) => {
                  if (!res.ok) throw new Error('Failed to load profile');
                  return res.json();
                })
                .then((data) => {
                  methods.reset({
                    fullName: data.fullName || '',
                    email: data.email || '',
                    jobTitle: data.jobTitle || '',
                    bio: data.bio || '',
                    phoneNumber: data.phoneNumber || '',
                    timezone: data.timezone || defaultSettingsValues.timezone,
                    notifyWeeklyDigest: data.notifyWeeklyDigest !== undefined ? data.notifyWeeklyDigest : true,
                    notifyNewProject: data.notifyNewProject !== undefined ? data.notifyNewProject : true,
                    notifyBilling: data.notifyBilling !== undefined ? data.notifyBilling : true,
                    notifyMentions: data.notifyMentions !== undefined ? data.notifyMentions : true,
                    compactMode: data.compactMode !== undefined ? data.compactMode : false,
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                  });
                })
                .catch(() => setHasError(true))
                .finally(() => setIsLoading(false));
            }}
          />
        </div>
      </div>
    );
  }

  const onSubmit = async (values: SettingsFormValues) => {
    try {
      const res = await fetch(API_ENDPOINTS.profile, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        toast.success('Settings saved successfully.');
        methods.setValue('currentPassword', '');
        methods.setValue('newPassword', '');
        methods.setValue('confirmPassword', '');
      } else {
        const errorData = await res.json().catch(() => ({}));
        toast.error(errorData.error || 'Failed to save settings.');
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
