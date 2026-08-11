import { Header, Sidebar, DynamicBreadcrumb } from '@/components/layout';
import { DemoBanner } from '@/components/dashboard/demo-banner';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground font-sans selection:bg-primary/30">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden relative">
        <Header />
        <DemoBanner />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            <DynamicBreadcrumb />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
