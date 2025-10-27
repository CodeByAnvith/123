import { Card } from "@/components/ui/card";
import { StatsCard } from "@/components/StatsCard";
import { ClassCard } from "@/components/ClassCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Users, CheckCircle2, XCircle, Clock } from "lucide-react";

export default function AdminDashboard() {
  //todo: remove mock functionality
  const mockStats = {
    totalStudents: 245,
    presentToday: 218,
    absentToday: 15,
    lateToday: 12,
  };

  const mockClasses = [
    {
      id: "1",
      name: "Computer Science 101",
      code: "CS101",
      department: "Computer Science",
      schedule: "Mon, Wed 9:00 AM",
      studentCount: 45,
      location: "Room 204",
    },
    {
      id: "2",
      name: "Advanced Mathematics",
      code: "MATH201",
      department: "Mathematics",
      schedule: "Tue, Thu 2:00 PM",
      studentCount: 38,
      location: "Room 305",
    },
    {
      id: "3",
      name: "Physics Laboratory",
      code: "PHY301",
      department: "Physics",
      schedule: "Fri 10:00 AM",
      studentCount: 30,
      location: "Lab Building",
    },
  ];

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
              value={mockStats.totalStudents}
              icon={Users}
              testId="stat-total"
            />
            <StatsCard
              title="Present Today"
              value={mockStats.presentToday}
              icon={CheckCircle2}
              trend="89% attendance"
              testId="stat-present"
            />
            <StatsCard
              title="Absent Today"
              value={mockStats.absentToday}
              icon={XCircle}
              testId="stat-absent"
            />
            <StatsCard
              title="Late Today"
              value={mockStats.lateToday}
              icon={Clock}
              testId="stat-late"
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Active Classes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockClasses.map((classData) => (
              <ClassCard
                key={classData.id}
                name={classData.name}
                code={classData.code}
                department={classData.department}
                schedule={classData.schedule}
                studentCount={classData.studentCount}
                location={classData.location}
                onViewDetails={() => console.log("View details:", classData.id)}
                testId={`class-${classData.id}`}
              />
            ))}
          </div>
        </div>

        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="bg-destructive/10 p-2 rounded-lg">
                <XCircle className="h-4 w-4 text-destructive" />
              </div>
              <div>
                <p className="text-sm font-medium">High Absence Rate</p>
                <p className="text-xs text-muted-foreground">
                  Physics Lab has 8 absent students today
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="bg-primary/10 p-2 rounded-lg">
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">Perfect Attendance</p>
                <p className="text-xs text-muted-foreground">
                  CS101 has 100% attendance rate this week
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
