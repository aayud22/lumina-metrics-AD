'use client';

import {
  Payload,
  NameType,
  ValueType,
} from 'recharts/types/component/DefaultTooltipContent';
import { TooltipProps } from 'recharts';

interface CustomTooltipProps extends TooltipProps<ValueType, NameType> {
  variant?: 'revenue' | 'pie';
  payload?: Payload<ValueType, NameType>[];
  label?: string;
}

export const CustomTooltip = ({
  active,
  payload,
  label,
  variant,
}: CustomTooltipProps) => {
  if (!active || !payload || !payload.length) return null;

  if (variant === 'pie') {
    return (
      <div className="bg-popover text-popover-foreground border border-border shadow-md rounded-lg p-3 text-sm flex items-center gap-2">
        <div
          className="w-3 h-3 rounded-full"
          style={{
            backgroundColor: payload[0].payload?.fill || payload[0].color,
          }}
        />
        <span className="font-medium">{payload[0].name}:</span>
        <span className="font-bold">{payload[0].value}%</span>
      </div>
    );
  }

  if (variant === 'revenue') {
    return (
      <div className="bg-popover text-popover-foreground border border-border shadow-md rounded-lg p-3 text-sm min-w-25">
        <p className="font-medium mb-1">{label}</p>
        <p className="text-primary font-bold">
          ${Number(payload[0].value).toLocaleString()}
        </p>
      </div>
    );
  }

  // Default / Stacked Bar variant
  return (
    <div className="bg-popover text-popover-foreground border border-border shadow-md rounded-lg p-3 text-sm min-w-35">
      {label && (
        <p className="font-medium mb-2 border-b border-border pb-1">{label}</p>
      )}
      <div className="flex flex-col gap-1.5">
        {payload.map((entry, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground capitalize">
                {entry.name}
              </span>
            </div>
            <span className="font-bold">{entry.value?.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
