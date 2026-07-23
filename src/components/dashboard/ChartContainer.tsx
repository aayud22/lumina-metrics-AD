export const ChartContainer = ({
  title,
  action,
  children,
  subtitle,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}) => {
  return (
    <div className="p-5 lg:p-6 bg-card text-card-foreground rounded-2xl shadow-sm border border-border w-full h-full min-h-82.5 flex flex-col transition-all">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6">
        <div>
          {title && (
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="flex-1 w-full relative">
        {children || (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted/20 rounded-lg border border-dashed border-border">
            Chart goes here
          </div>
        )}
      </div>
    </div>
  );
};
