'use client';

import React from 'react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/Button';
import { useFormContext } from 'react-hook-form';
import { Shield, Smartphone, Laptop } from 'lucide-react';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';

export const SecurityTab: React.FC = () => {
  const { register, formState: { errors } } = useFormContext();
  const [isRevokeModalOpen, setIsRevokeModalOpen] = React.useState(false);

  const handleRevoke = () => {
    toast.success('Session revoked successfully.');
    setIsRevokeModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card className="flex flex-col bg-card border-border p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-1">Change Password</h2>
          <p className="text-sm text-muted-foreground">Ensure your account is using a long, random password to stay secure.</p>
        </div>

        <div className="flex flex-col gap-6 max-w-lg">
          <div className="flex flex-col gap-2">
            <Label htmlFor="currentPassword" className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Current Password</Label>
            <Input 
              id="currentPassword" 
              type="password"
              {...register('currentPassword')}
              className="bg-transparent border-border focus-visible:ring-indigo-500/50 h-11 text-sm text-foreground"
            />
            {errors.currentPassword && <span className="text-destructive text-xs mt-1">{errors.currentPassword.message as string}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="newPassword" className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">New Password</Label>
            <Input 
              id="newPassword" 
              type="password"
              {...register('newPassword')}
              className="bg-transparent border-border focus-visible:ring-indigo-500/50 h-11 text-sm text-foreground"
            />
            {errors.newPassword && <span className="text-destructive text-xs mt-1">{errors.newPassword.message as string}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="confirmPassword" className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Confirm Password</Label>
            <Input 
              id="confirmPassword" 
              type="password"
              {...register('confirmPassword')}
              className="bg-transparent border-border focus-visible:ring-indigo-500/50 h-11 text-sm text-foreground"
            />
            {errors.confirmPassword && <span className="text-destructive text-xs mt-1">{errors.confirmPassword.message as string}</span>}
          </div>
        </div>
      </Card>

      <Card className="flex flex-col bg-card border-border p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-1">Two-Factor Authentication</h2>
          <p className="text-sm text-muted-foreground">Add additional security to your account using two-factor authentication.</p>
        </div>

        <div className="flex items-center justify-between p-4 border border-border rounded-xl bg-transparent">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/20">
              <Shield className="w-6 h-6 text-indigo-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-15 font-bold text-foreground">Authenticator App</span>
              <span className="text-sm text-muted-foreground">Use an app like 1Password or Google Authenticator.</span>
            </div>
          </div>
          <Button variant="outline" className="bg-muted border-border hover:bg-muted/80 text-foreground">
            Enable
          </Button>
        </div>
      </Card>

      <Card className="flex flex-col bg-card border-border p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-1">Active Sessions</h2>
          <p className="text-sm text-muted-foreground">Manage and revoke your active sessions across devices.</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-xl bg-transparent">
            <div className="flex items-center gap-4">
              <div className="bg-muted/50 p-2.5 rounded-lg border border-border/50">
                <Laptop className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-15 font-bold text-foreground">Mac OS • Chrome</span>
                <span className="text-sm text-emerald-400">Active now • IP: 192.168.1.1</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-border rounded-xl bg-transparent opacity-80">
            <div className="flex items-center gap-4">
              <div className="bg-muted/50 p-2.5 rounded-lg border border-border/50">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-15 font-bold text-foreground">iOS • Safari</span>
                <span className="text-sm text-muted-foreground">Last active 2 days ago • IP: 10.0.0.45</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => setIsRevokeModalOpen(true)}
            >
              Revoke
            </Button>
          </div>
        </div>
      </Card>

      <ConfirmDeleteModal
        isOpen={isRevokeModalOpen}
        onClose={() => setIsRevokeModalOpen(false)}
        onConfirm={handleRevoke}
        title="Revoke Session"
        message="Are you sure you want to revoke this session? The device will be logged out immediately."
      />
    </div>
  );
};
