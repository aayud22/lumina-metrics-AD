'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui';
import { Loader2 } from 'lucide-react';
import { getActivityIcon, getIconBg } from '@/lib/utils';
import { ActivityItem } from '@/types/team.types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const TeamActivityPage = () => {
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(API_ENDPOINTS.team)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) setActivity(data?.activity || []);
      })
      .catch(() => {
        if (!cancelled) setActivity([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="flex flex-col max-w-4xl w-full pb-10">

      <Card className="flex flex-col bg-card border-border p-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground/50" />
          </div>
        ) : (
          <div className="flex flex-col gap-8 relative">
            {/* Subtle timeline line */}
            <div className="absolute left-6 top-2 bottom-2 w-px bg-border z-0" />

            {activity.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-12">
                No activity yet.
              </p>
            ) : (
              activity.map(item => (
                <div key={item.id} className="relative z-10 flex gap-6">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border shrink-0 ${getIconBg(item.type)}`}>
                    {getActivityIcon(item.type)}
                  </div>
                  <div className="flex flex-col pt-1.5">
                    <span className="text-base text-muted-foreground leading-snug">
                      <strong className="text-foreground font-semibold">{item.actor}</strong> {item.action} <span className="text-foreground/80">{item.target}</span>
                    </span>
                    <span className="text-sm text-muted-foreground/60 mt-1">{item.timestamp}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </Card>
    </div>
  );
};

export default TeamActivityPage;
