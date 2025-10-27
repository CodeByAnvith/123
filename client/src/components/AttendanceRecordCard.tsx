import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface AttendanceRecordCardProps {
  className: string;
  time: string;
  date: string;
  status: "present" | "absent" | "late";
  testId?: string;
}

const statusConfig = {
  present: {
    icon: CheckCircle2,
    label: "Present",
    variant: "default" as const,
  },
  absent: {
    icon: XCircle,
    label: "Absent",
    variant: "destructive" as const,
  },
  late: {
    icon: Clock,
    label: "Late",
    variant: "secondary" as const,
  },
};

export function AttendanceRecordCard({
  className,
  time,
  date,
  status,
  testId,
}: AttendanceRecordCardProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className="p-4 hover-elevate" data-testid={testId}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold" data-testid={`${testId}-class`}>
              {className}
            </p>
            <p className="text-sm text-muted-foreground">
              {date} • {time}
            </p>
          </div>
        </div>
        <Badge variant={config.variant} data-testid={`${testId}-status`}>
          {config.label}
        </Badge>
      </div>
    </Card>
  );
}
