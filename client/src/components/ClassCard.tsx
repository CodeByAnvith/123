import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Clock, MapPin } from "lucide-react";

interface ClassCardProps {
  name: string;
  code: string;
  department: string;
  schedule: string;
  studentCount: number;
  location?: string;
  onViewDetails?: () => void;
  testId?: string;
}

export function ClassCard({
  name,
  code,
  department,
  schedule,
  studentCount,
  location,
  onViewDetails,
  testId,
}: ClassCardProps) {
  return (
    <Card className="p-6 hover-elevate" data-testid={testId}>
      <div className="space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg" data-testid={`${testId}-name`}>
              {name}
            </h3>
            <Badge variant="secondary">{code}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">{department}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{schedule}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              {studentCount} students
            </span>
          </div>
          {location && (
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{location}</span>
            </div>
          )}
        </div>

        {onViewDetails && (
          <Button
            variant="outline"
            className="w-full"
            onClick={onViewDetails}
            data-testid={`${testId}-view`}
          >
            View Details
          </Button>
        )}
      </div>
    </Card>
  );
}
