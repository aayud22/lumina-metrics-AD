'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Loader2, BarChart3, ArrowLeft, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { ROUTES } from '@/constants/routes';

function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const supabase = createClient();

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = pastedData.split('').concat(Array(6).fill('')).slice(0, 6);
    setOtp(newOtp);
    const lastFilledIndex = Math.min(pastedData.length, 5);
    const lastInput = document.getElementById(`otp-${lastFilledIndex}`);
    lastInput?.focus();
  };

  const handleVerify = async () => {
    const token = otp.join('');
    if (token.length !== 6) {
      toast.error('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'signup',
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    setVerified(true);
    setLoading(false);
    setTimeout(() => router.push(ROUTES.dashboard.base), 2000);
  };

  if (verified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="w-full max-w-sm space-y-6 text-center">
          <div className="mx-auto h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
            <Check className="h-7 w-7 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              Email verified
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your account has been verified. Redirecting to dashboard...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex items-center gap-2.5 justify-center">
          <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Lumina Metrics
          </span>
        </div>

        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold text-foreground tracking-tight">
            Verify your email
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Enter the 6-digit code sent to{' '}
            <span className="font-medium text-foreground">
              {email || 'your email'}
            </span>
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <Input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="h-14 w-12 text-center text-lg font-semibold rounded-xl border-border bg-background"
                autoFocus={index === 0}
              />
            ))}
          </div>

          <Button
            size="lg"
            className="w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-medium transition-all"
            onClick={handleVerify}
            disabled={loading || otp.join('').length !== 6}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Verify email'}
          </Button>
        </div>

        <div className="space-y-3 text-center">
          <p className="text-xs text-muted-foreground">
            Didn&apos;t receive the code?{' '}
            <button
              onClick={async () => {
                if (email) {
                  const { error } = await supabase.auth.signInWithOtp({
                    email,
                    options: { shouldCreateUser: false },
                  });
                  if (error) toast.error(error.message);
                  else toast.success('New code sent!');
                }
              }}
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Resend code
            </button>
          </p>
          <Link
            href={ROUTES.login}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <VerifyOtpForm />
    </Suspense>
  );
}
