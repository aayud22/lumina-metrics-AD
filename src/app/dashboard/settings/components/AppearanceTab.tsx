'use client';

import React from 'react';
import { useTheme } from 'next-themes';
import { Label } from '@/components/ui/label';
import { Card, Button } from '@/components/ui';
import { Switch } from '@/components/ui/switch';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useFormContext, Controller } from 'react-hook-form';

export const AppearanceTab: React.FC = () => {
  const { control } = useFormContext();
  const { theme, setTheme } = useTheme();

  return (
    <Card className="flex flex-col bg-card border-border p-8 gap-7">
      <div>
        <h2 className="text-xl font-bold text-foreground mb-1">Appearance</h2>
        <p className="text-sm text-muted-foreground">Customize how Lumina Metrics looks on your device.</p>
      </div>

      <div className="flex flex-col gap-7">
        {/* Theme Selector */}
        <div className="flex flex-col gap-4">
          <Label className="text-15 font-bold text-foreground">Theme</Label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setTheme('light')}
              className={`h-auto flex flex-col items-center p-4 rounded-xl border-2 transition-all group ${theme === 'light' ? 'border-indigo-500 bg-indigo-500/5' : 'border-border bg-transparent hover:border-primary/50 cursor-pointer'}`}
            >
              <div className="w-full aspect-4/3 rounded-md border border-mockup-light-border bg-mockup-light-bg p-2 flex gap-2 shadow-sm mb-3">
                <div className="w-30p h-full bg-mockup-light-card rounded-sm border border-mockup-light-border flex flex-col gap-1.5 p-1.5">
                  <div className="w-full h-2 bg-mockup-light-element rounded-sm" />
                  <div className="w-full h-1.5 bg-mockup-light-element rounded-sm" />
                  <div className="w-4/5 h-1.5 bg-mockup-light-element rounded-sm" />
                </div>
                <div className="w-70p h-full flex flex-col gap-2">
                  <div className="w-full h-4 bg-mockup-light-card rounded-sm border border-mockup-light-border" />
                  <div className="w-full flex-1 bg-mockup-light-card rounded-sm border border-mockup-light-border flex p-1.5 gap-1.5">
                    <div className="w-1/2 h-full bg-indigo-500/10 rounded-sm border border-indigo-500/20" />
                    <div className="w-1/2 h-full bg-indigo-500/10 rounded-sm border border-indigo-500/20" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <Sun className={`w-4 h-4 ${theme === 'light' ? 'text-indigo-500' : 'text-muted-foreground group-hover:text-foreground'}`} />
                Light
              </div>
            </Button>

            <Button
              variant="outline"
              type="button"
              onClick={() => setTheme('dark')}
              className={`h-auto flex flex-col items-center p-4 rounded-xl border-2 transition-all group ${theme === 'dark' ? 'border-indigo-500 bg-indigo-500/5' : 'border-border bg-transparent hover:border-primary/50 cursor-pointer'}`}
            >
              <div className="w-full aspect-4/3 rounded-md border border-mockup-dark-border bg-mockup-dark-bg p-2 flex gap-2 shadow-sm mb-3">
                <div className="w-30p h-full bg-mockup-dark-card rounded-sm border border-mockup-dark-border flex flex-col gap-1.5 p-1.5">
                  <div className="w-full h-2 bg-mockup-dark-element rounded-sm" />
                  <div className="w-full h-1.5 bg-mockup-dark-element rounded-sm" />
                  <div className="w-4/5 h-1.5 bg-mockup-dark-element rounded-sm" />
                </div>
                <div className="w-70p h-full flex flex-col gap-2">
                  <div className="w-full h-4 bg-mockup-dark-card rounded-sm border border-mockup-dark-border" />
                  <div className="w-full flex-1 bg-mockup-dark-card rounded-sm border border-mockup-dark-border flex p-1.5 gap-1.5">
                    <div className="w-1/2 h-full bg-indigo-500/20 rounded-sm border border-indigo-500/30" />
                    <div className="w-1/2 h-full bg-indigo-500/20 rounded-sm border border-indigo-500/30" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <Moon className={`w-4 h-4 ${theme === 'dark' ? 'text-indigo-500' : 'text-muted-foreground group-hover:text-foreground'}`} />
                Dark
              </div>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setTheme('system')}
              className={`h-auto flex flex-col items-center p-4 rounded-xl border-2 transition-all group ${theme === 'system' ? 'border-indigo-500 bg-indigo-500/5' : 'border-border bg-transparent hover:border-primary/50 cursor-pointer'}`}
            >
              <div className="w-full aspect-4/3 rounded-md border border-border flex overflow-hidden shadow-sm mb-3 relative">
                <div className="w-1/2 h-full bg-mockup-light-bg p-2 border-r border-border flex gap-2 relative">
                  <div className="w-full h-full bg-mockup-light-card rounded-sm border border-mockup-light-border flex flex-col gap-1.5 p-1.5 overflow-hidden relative shadow-sm">
                    <div className="w-full h-2 bg-mockup-light-element rounded-sm" />
                    <div className="w-full h-1.5 bg-mockup-light-element rounded-sm" />
                    <div className="w-4/5 h-1.5 bg-mockup-light-element rounded-sm" />
                  </div>
                </div>
                <div className="w-1/2 h-full bg-mockup-dark-bg p-2 flex gap-2 relative">
                  <div className="w-full h-full flex flex-col gap-2 relative">
                    <div className="w-full h-4 bg-mockup-dark-card rounded-sm border border-mockup-dark-border shadow-sm" />
                    <div className="w-full flex-1 bg-mockup-dark-card rounded-sm border border-mockup-dark-border flex p-1.5 gap-1.5 shadow-sm">
                      <div className="w-full h-full bg-indigo-500/20 rounded-sm border border-indigo-500/30" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <Monitor className={`w-4 h-4 ${theme === 'system' ? 'text-indigo-500' : 'text-muted-foreground group-hover:text-foreground'}`} />
                System
              </div>
            </Button>
          </div>
        </div>

        {/* Interface Density */}
        <div className="w-full h-px bg-border/50" />
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1 pr-4">
            <Label htmlFor="compactMode" className="text-15 font-bold text-foreground cursor-pointer">
              Compact Density
            </Label>
            <p className="text-sm text-muted-foreground">
              Reduces padding in tables and lists to fit more information on the screen.
            </p>
          </div>
          <Controller
            name="compactMode"
            control={control}
            render={({ field }) => (
              <Switch
                id="compactMode"
                checked={field.value}
                onCheckedChange={field.onChange}
                className="data-[state=checked]:bg-indigo-500"
              />
            )}
          />
        </div>
      </div>
    </Card>
  );
};
