'use client';

import React from 'react';
import { Card } from '@/components/ui';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/Button';
import { useFormContext } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Clock, ChevronDown } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

export const ProfileTab: React.FC = () => {
  const { register, formState: { errors }, watch, setValue } = useFormContext();
  const timezone = watch('timezone') || 'Pacific Time (PT) - UTC-8';

  const labelClasses = "text-4xs font-bold text-muted-foreground uppercase tracking-widest";
  const inputClasses = "bg-bg-tertiary border-border focus-visible:ring-1 focus-visible:ring-indigo-500/50 h-10 text-13 text-foreground mt-1 rounded-md";

  return (
    <div className="flex flex-col gap-6">
      
      {/* Card 1: Public Profile */}
      <Card className="flex flex-col bg-card-alt border-transparent p-6 sm:p-8 rounded-xl shadow-none">
        <h2 className="text-17 font-bold text-foreground mb-8">Public Profile</h2>
        
        <div className="flex flex-col gap-8">
          
          {/* Avatar Section */}
          <div className="flex items-center gap-6">
            <div className="relative group rounded-full overflow-hidden bg-muted/20 border border-border p-1 w-19 h-19 flex items-center justify-center shrink-0">
              <Avatar className="w-full h-full rounded-full">
                <AvatarImage src="/avatar.jpg" alt="Profile" className="object-cover" />
                <AvatarFallback className="bg-muted text-muted-foreground">AR</AvatarFallback>
              </Avatar>
            </div>
            <div className="flex flex-col gap-2">
              <Button type="button" variant="outline" className="bg-btn-secondary hover:bg-btn-secondary-hover border-transparent text-foreground h-7 px-3 text-3xs font-bold tracking-wider uppercase rounded w-fit">
                Change avatar
              </Button>
              <span className="text-2xs text-muted-foreground tracking-wide font-medium">
                JPG, GIF or PNG. Max size of 800K.
              </span>
            </div>
          </div>

          {/* Form Fields - Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <Label htmlFor="fullName" className={labelClasses}>Full Name</Label>
              <Input 
                id="fullName" 
                {...register('fullName')}
                className={inputClasses}
                placeholder="Alex Rivera"
              />
              {errors.fullName && <span className="text-destructive text-xs mt-1">{errors.fullName.message as string}</span>}
            </div>
            
            <div className="flex flex-col">
              <Label htmlFor="email" className={labelClasses}>Email Address</Label>
              <Input 
                id="email" 
                type="email"
                {...register('email')}
                className={inputClasses}
                placeholder="admin@acme.corp"
              />
              {errors.email && <span className="text-destructive text-xs mt-1">{errors.email.message as string}</span>}
            </div>
          </div>

          {/* Form Fields - Row 2 */}
          <div className="flex flex-col">
            <Label htmlFor="jobTitle" className={labelClasses}>Job Title</Label>
            <Input 
              id="jobTitle" 
              {...register('jobTitle')}
              className={inputClasses}
              placeholder="Principal Designer"
            />
            {errors.jobTitle && <span className="text-destructive text-xs mt-1">{errors.jobTitle.message as string}</span>}
          </div>

          {/* Form Fields - Row 3 */}
          <div className="flex flex-col relative">
            <Label htmlFor="bio" className={labelClasses}>Professional Bio</Label>
            <Textarea 
              id="bio"
              {...register('bio')}
              className={`bg-bg-tertiary border-border focus-visible:ring-1 focus-visible:ring-indigo-500/50 min-h-22.5 text-13 text-foreground resize-none p-3 mt-1 rounded-md`}
              placeholder="Principal Designer focused on developing high-precision data visualization systems..."
            />
            {errors.bio && <span className="text-destructive text-xs mt-1">{errors.bio.message as string}</span>}
            
            <div className="text-right mt-2 text-3xs font-bold text-muted-foreground">
              0 / 500 characters
            </div>
          </div>

        </div>
      </Card>

      {/* Card 2: Contact Information */}
      <Card className="flex flex-col bg-card-alt border-transparent p-6 sm:p-8 rounded-xl shadow-none">
        <h2 className="text-17 font-bold text-foreground mb-6">Contact Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <Label htmlFor="phoneNumber" className={labelClasses}>Phone Number</Label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <Input 
                id="phoneNumber" 
                {...register('phoneNumber')}
                className={`${inputClasses} pl-9 mt-0`}
                placeholder="+1 (555) 000-1234"
              />
            </div>
            {errors.phoneNumber && <span className="text-destructive text-xs mt-1">{errors.phoneNumber.message as string}</span>}
          </div>
          
          <div className="flex flex-col">
            <Label htmlFor="timezone" className={labelClasses}>Timezone</Label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    type="button"
                    variant="outline" 
                    className={`flex w-full justify-between items-center rounded-md px-3 py-2 ${inputClasses} pl-9 mt-0 font-normal hover:bg-transparent bg-transparent border-border hover:text-foreground`}
                  >
                    <span className="truncate">{timezone}</span>
                    <ChevronDown className="w-4 h-4 text-muted-foreground opacity-50 shrink-0" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-[calc(100vw-3rem)] sm:w-95 bg-card border-border z-50">
                  <DropdownMenuItem onClick={() => setValue('timezone', 'Pacific Time (PT) - UTC-8')} className="hover:bg-muted/50 cursor-pointer py-2.5">
                    Pacific Time (PT) - UTC-8
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setValue('timezone', 'Eastern Time (ET) - UTC-5')} className="hover:bg-muted/50 cursor-pointer py-2.5">
                    Eastern Time (ET) - UTC-5
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setValue('timezone', 'Coordinated Universal Time (UTC)')} className="hover:bg-muted/50 cursor-pointer py-2.5">
                    Coordinated Universal Time (UTC)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {errors.timezone && <span className="text-destructive text-xs mt-1">{errors.timezone.message as string}</span>}
          </div>
        </div>
      </Card>
      
    </div>
  );
};
