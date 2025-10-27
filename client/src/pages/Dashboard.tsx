import { StudentHeader } from "@/components/StudentHeader";
import { StatsCard } from "@/components/StatsCard";
import { AttendanceRecordCard } from "@/components/AttendanceRecordCard";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, Plus } from "lucide-react";
import { Link } from "wouter";
import studentImage from "@assets/generated_images/Student_with_smartphone_doodle_cb1aac60.png";

export default function Dashboard() {
  //todo: remove mock functionality
  const mockRecentAttendance = [
    {
      id: "1",
      className: "Computer Science 101",
      time: "09:00 AM",
      date: "Oct 27, 2025",
      status: "present" as const,
    },
    {
      id: "2",
      className: "Mathematics 201",
      time: "11:30 AM",
      date: "Oct 26, 2025",
      status: "present" as const,
    },
    {
      id: "3",
      className: "Physics Lab",
      time: "02:00 PM",
      date: "Oct 25, 2025",
      status: "late" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <StudentHeader greeting="Good Morning" studentName="Ashish Kumar" />
      
      <div className="max-w-4xl mx-auto px-4 -mt-4 space-y-6">
        <div className="flex items-center gap-4 bg-card p-4 rounded-2xl border border-card-border">
          <img
            src={studentImage}
            alt="Student"
            className="w-16 h-16 object-contain"
          />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Welcome back!</p>
            <p className="font-semibold">Ready to mark your attendance?</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <StatsCard
            title="Attendance Rate"
            value="92%"
            icon={CheckCircle2}
            trend="This month"
            testId="stat-attendance"
          />
          <StatsCard
            title="Classes Today"
            value="4"
            icon={Calendar}
            testId="stat-classes"
          />
        </div>

        <Link href="/mark-attendance">
          <Button
            size="lg"
            className="w-full rounded-full text-base font-semibold"
            data-testid="button-mark-attendance"
          >
            <Plus className="h-5 w-5 mr-2" />
            Mark Attendance Now
          </Button>
        </Link>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Recent Activity</h2>
            <Link href="/history">
              <Button variant="ghost" size="sm" data-testid="button-view-all">
                View All
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {mockRecentAttendance.map((record) => (
              <AttendanceRecordCard
                key={record.id}
                className={record.className}
                time={record.time}
                date={record.date}
                status={record.status}
                testId={`record-${record.id}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
