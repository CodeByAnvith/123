import { useState } from "react";
import { StudentHeader } from "@/components/StudentHeader";
import { AttendanceRecordCard } from "@/components/AttendanceRecordCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Student, AttendanceRecord, Class } from "@shared/schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function History() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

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

  const getClassName = (classId: string) => {
    const classData = classes.find(c => c.id === classId);
    return classData?.name || "Unknown Class";
  };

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

  const filteredRecords = attendanceRecords.filter((record) => {
    const className = getClassName(record.classId);
    const matchesSearch = className
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || record.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <StudentHeader greeting="Attendance" studentName="History" />
      
      <div className="max-w-4xl mx-auto px-4 -mt-4 space-y-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-40" data-testid="select-filter">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="present">Present</SelectItem>
              <SelectItem value="late">Late</SelectItem>
              <SelectItem value="absent">Absent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {filteredRecords.length} Records
          </h2>
          <Button variant="outline" size="sm" data-testid="button-calendar">
            <Calendar className="h-4 w-4 mr-2" />
            Calendar View
          </Button>
        </div>

        {filteredRecords.length === 0 ? (
          <EmptyState
            title="No Records Found"
            description="Try adjusting your search or filter criteria."
            testId="empty-state"
          />
        ) : (
          <div className="space-y-3">
            {filteredRecords.map((record) => (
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
  );
}
