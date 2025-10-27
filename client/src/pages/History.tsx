import { useState } from "react";
import { StudentHeader } from "@/components/StudentHeader";
import { AttendanceRecordCard } from "@/components/AttendanceRecordCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar } from "lucide-react";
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

  //todo: remove mock functionality
  const mockAttendanceHistory = [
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
      date: "Oct 27, 2025",
      status: "present" as const,
    },
    {
      id: "3",
      className: "Physics Lab",
      time: "02:00 PM",
      date: "Oct 26, 2025",
      status: "late" as const,
    },
    {
      id: "4",
      className: "English Literature",
      time: "10:00 AM",
      date: "Oct 25, 2025",
      status: "present" as const,
    },
    {
      id: "5",
      className: "Chemistry",
      time: "01:00 PM",
      date: "Oct 24, 2025",
      status: "absent" as const,
    },
  ];

  const filteredRecords = mockAttendanceHistory.filter((record) => {
    const matchesSearch = record.className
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
                className={record.className}
                time={record.time}
                date={record.date}
                status={record.status}
                testId={`record-${record.id}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
