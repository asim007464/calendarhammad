import { DashboardLayout } from "@/components/DashboardLayout";
import { DashboardHome } from "@/components/DashboardHome";
import { EqslMyLog } from "@/components/EqslMyLog";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardHome />
      <div className="mx-auto mt-6 max-w-6xl px-4 pb-8">
        <EqslMyLog />
      </div>
    </DashboardLayout>
  );
}
