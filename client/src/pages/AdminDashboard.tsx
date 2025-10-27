import { Card } from "@/components/ui/card";
import { StatsCard } from "@/components/StatsCard";
import { ClassCard } from "@/components/ClassCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Users, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface DashboardData {
  stats: {
    total: number;
    present: number;
    absent: number;
    late: number;
  };
  classes: Array<{
    id: string;
    name: string;
    code: string;
    department: string;
    schedule: string;
    studentCount: number;
  }>;
  totalStudents: number;
}

export default function AdminDashboard() {
  const { data: dashboardData } = useQuery<DashboardData>({
    queryKey: ["/api/admin/dashboard"],
  });

  const stats = dashboardData?.stats || {
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
  };

  const classes = dashboardData?.classes || [];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-admin-title">
              Admin Dashboard
            </h1>
            <p className="text-sm opacity-90 mt-1">
              Intelligent Classroom Attendance System
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Today's Overview</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Total Students"
              value={dashboardData?.totalStudents || 0}
              icon={Users}
              testId="stat-total"
            />
            <StatsCard
              title="Present Today"
              value={stats.present}
              icon={CheckCircle2}
              trend={`${stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0}% attendance`}
              testId="stat-present"
            />
            <StatsCard
              title="Absent Today"
              value={stats.absent}
              icon={XCircle}
              testId="stat-absent"
            />
            <StatsCard
              title="Late Today"
              value={stats.late}
              icon={Clock}
              testId="stat-late"
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Active Classes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classes.map((classData) => (
              <ClassCard
                key={classData.id}
                name={classData.name}
                code={classData.code}
                department={classData.department}
                schedule={classData.schedule}
                studentCount={classData.studentCount}
                onViewDetails={() => console.log("View details:", classData.id)}
                testId={`class-${classData.id}`}
              />
            ))}
          </div>
        </div>

        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {stats.absent > 5 && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="bg-destructive/10 p-2 rounded-lg">
                  <XCircle className="h-4 w-4 text-destructive" />
                </div>
                <div>
                  <p className="text-sm font-medium">High Absence Rate</p>
                  <p className="text-xs text-muted-foreground">
                    {stats.absent} students absent today
                  </p>
                </div>
              </div>
            )}
            {stats.present > 0 && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Attendance Tracking Active</p>
                  <p className="text-xs text-muted-foreground">
                    {stats.present} students marked present today
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
