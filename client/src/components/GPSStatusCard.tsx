import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GPSStatusCardProps {
  isInRange: boolean;
  distance?: number;
  locationName?: string;
  testId?: string;
}

export function GPSStatusCard({
  isInRange,
  distance,
  locationName = "Classroom",
  testId = "gps-status",
}: GPSStatusCardProps) {
  return (
    <Card className="p-6" data-testid={testId}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-2xl ${isInRange ? "bg-green-500/10" : "bg-destructive/10"}`}>
          <MapPin className={`h-6 w-6 ${isInRange ? "text-green-500" : "text-destructive"}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold">GPS Location</h3>
            <Badge variant={isInRange ? "default" : "destructive"} data-testid={`${testId}-badge`}>
              {isInRange ? (
                <>
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  In Range
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3 mr-1" />
                  Out of Range
                </>
              )}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {isInRange
              ? `You are within ${locationName} boundaries`
              : `You are ${distance}m away from ${locationName}`}
          </p>
        </div>
      </div>
    </Card>
  );
}
