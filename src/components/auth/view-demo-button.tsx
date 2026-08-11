'use client';

import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { setDemoCookie } from '@/lib/demo-client';
import { ROUTES } from '@/constants/routes';

export function ViewDemoButton() {
  const router = useRouter();

  const handleClick = () => {
    setDemoCookie();
    router.push(ROUTES.dashboard.base);
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full h-11 rounded-xl border-primary/30 bg-background text-primary hover:bg-primary/5 hover:text-primary font-medium"
      onClick={handleClick}
    >
      <Sparkles className="h-4 w-4" />
      View Demo Dashboard
    </Button>
  );
}
