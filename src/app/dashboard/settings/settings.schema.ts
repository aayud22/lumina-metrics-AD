import * as z from 'zod';

export const settingsSchema = z.object({
  // Profile
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  jobTitle: z.string().optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  
  // Contact Information
  phoneNumber: z.string().optional(),
  timezone: z.string().optional(),
  
  // Security
  currentPassword: z.string().optional(),
  newPassword: z.string().min(8, 'Password must be at least 8 characters').optional().or(z.literal('')),
  confirmPassword: z.string().optional(),
  
  // Notifications
  notifyWeeklyDigest: z.boolean(),
  notifyNewProject: z.boolean(),
  notifyBilling: z.boolean(),
  notifyMentions: z.boolean(),
  
  // Appearance
  compactMode: z.boolean(),
}).refine((data) => {
  if (data.newPassword && data.newPassword !== data.confirmPassword) {
    return false;
  }
  return true;
}, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettingsValues: Partial<SettingsFormValues> = {
  fullName: 'Alex Rivera',
  email: 'admin@acme.corp',
  jobTitle: 'Principal Designer',
  bio: 'Principal Designer focused on developing high-precision data visualization systems and minimalist SaaS architectures. Passionate about bridging the gap between complex backend metrics and intuitive user interfaces.',
  phoneNumber: '+1 (555) 000-1234',
  timezone: 'Pacific Time (PT) - UTC-8',
  notifyWeeklyDigest: true,
  notifyNewProject: true,
  notifyBilling: true,
  notifyMentions: true,
  compactMode: false,
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};
