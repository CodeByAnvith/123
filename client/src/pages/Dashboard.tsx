import { StudentHeader } from "@/components/StudentHeader";
import { StatsCard } from "@/components/StatsCard";
import { AttendanceRecordCard } from "@/components/AttendanceRecordCard";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, Plus } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import studentImage from "@assets/generated_images/Student_with_smartphone_doodle_cb1aac60.png";
import type { Student, AttendanceRecord, Class } from "@shared/schema";

export default function Dashboard() {
  const { data: student } = useQuery<Student>({
    queryKey: ["/api/students/current"],
  });

  const { data: attendanceRecords = [] } = useQuery<AttendanceRecord[]>({
    queryKey: ["/api/attendance/student", student?.studentId],
    enabled: !!student?.studentId,
  });

  const { data: classes = [] } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

  const recentRecords = attendanceRecords.slice(0, 3);

  const attendanceRate = attendanceRecords.length > 0
    ? Math.round((attendanceRecords.filter(r => r.status === "present").length / attendanceRecords.length) * 100)
    : 92;

  const classesToday = classes.length;

  const formatDate = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getClassName = (classId: string) => {
    const classData = classes.find(c => c.id === classId);
    return classData?.name || "Unknown Class";
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <StudentHeader 
        greeting="Good Morning" 
        studentName={student?.name.split(" ")[0] || "Student"} 
      />
      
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
            value={`${attendanceRate}%`}
            icon={CheckCircle2}
            trend="This month"
            testId="stat-attendance"
          />
          <StatsCard
            title="Classes Today"
            value={classesToday}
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
          {recentRecords.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No attendance records yet
            </p>
          ) : (
            <div className="space-y-3">
              {recentRecords.map((record) => (
                <AttendanceRecordCard
                  key={record.id}
                  className={getClassName(record.classId)}
                  time={formatTime(record.timestamp)}
                  date={formatDate(record.timestamp)}
                  status={record.status as "present" | "absent" | "late"}
                  testId={`record-${record.id}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
