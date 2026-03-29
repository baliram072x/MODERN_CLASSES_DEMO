import { DashboardLayout } from "@/components/DashboardLayout";

export default function ComingSoon() {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Coming Soon</h2>
        <p className="text-muted-foreground">This page is currently under development.</p>
      </div>
    </DashboardLayout>
  );
}
