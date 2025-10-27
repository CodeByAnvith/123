import { useState } from "react";
import { StudentHeader } from "@/components/StudentHeader";
import { GPSStatusCard } from "@/components/GPSStatusCard";
import { FingerprintScanner } from "@/components/FingerprintScanner";
import { AttendanceSuccessModal } from "@/components/AttendanceSuccessModal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Student, Class } from "@shared/schema";

export default function MarkAttendance() {
  const [gpsVerified, setGpsVerified] = useState(false);
  const [fingerprintVerified, setFingerprintVerified] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const { toast } = useToast();

  const { data: student } = useQuery<Student>({
    queryKey: ["/api/students/current"],
  });

  const { data: classes = [] } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

  const currentClass = classes[0];

  const attendanceMutation = useMutation({
    mutationFn: async (data: {
      studentId: string;
      classId: string;
      status: string;
      latitude: string;
      longitude: string;
      verified: boolean;
    }) => {
      return await apiRequest("/api/attendance", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance/student"] });
      setShowSuccess(true);
      setGpsVerified(false);
      setFingerprintVerified(false);
      setCurrentLocation(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit attendance. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGPSCheck = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentLocation({ lat: latitude, lng: longitude });
          
          if (currentClass) {
            const classLat = parseFloat(currentClass.latitude);
            const classLng = parseFloat(currentClass.longitude);
            const distance = calculateDistance(
              latitude,
              longitude,
              classLat,
              classLng
            );
            
            if (distance <= currentClass.radius) {
              setGpsVerified(true);
              toast({
                title: "Location Verified",
                description: "You are within the classroom boundaries.",
              });
            } else {
              toast({
                title: "Out of Range",
                description: `You are ${Math.round(distance)}m away from the classroom.`,
                variant: "destructive",
              });
            }
          }
        },
        (error) => {
          console.error("GPS Error:", error);
          toast({
            title: "GPS Error",
            description: "Unable to get your location. Please enable GPS.",
            variant: "destructive",
          });
        }
      );
    } else {
      setGpsVerified(true);
      setCurrentLocation({ lat: 28.6139, lng: 77.2090 });
      toast({
        title: "GPS Simulation",
        description: "Location verified (simulated for demo).",
      });
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const handleFingerprintScan = (success: boolean) => {
    if (success) {
      setFingerprintVerified(true);
      toast({
        title: "Identity Verified",
        description: "Fingerprint authentication successful.",
      });
    }
  };

  const handleSubmit = () => {
    if (!student || !currentClass || !currentLocation) return;

    attendanceMutation.mutate({
      studentId: student.studentId,
      classId: currentClass.id,
      status: "present",
      latitude: currentLocation.lat.toString(),
      longitude: currentLocation.lng.toString(),
      verified: true,
    });
  };

  const canSubmit = gpsVerified && fingerprintVerified && !attendanceMutation.isPending;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <StudentHeader greeting="Mark Your" studentName="Attendance" />
      
      <div className="max-w-2xl mx-auto px-4 -mt-4 space-y-6">
        {currentClass ? (
          <>
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Current Class</h2>
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold" data-testid="text-current-class">
                    {currentClass.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {currentClass.schedule}
                  </p>
                </div>
              </div>
            </Card>

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                  1
                </span>
                Verify Location
              </h3>
              <GPSStatusCard
                isInRange={gpsVerified}
                distance={gpsVerified ? 0 : 15}
                locationName={currentClass.name}
              />
              {!gpsVerified && (
                <Button
                  className="w-full mt-3"
                  onClick={handleGPSCheck}
                  data-testid="button-check-gps"
                >
                  Check GPS Location
                </Button>
              )}
            </div>

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                  2
                </span>
                Verify Identity
              </h3>
              <FingerprintScanner
                onScanComplete={handleFingerprintScan}
                isScanning={false}
              />
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={!canSubmit}
              onClick={handleSubmit}
              data-testid="button-submit-attendance"
            >
              {attendanceMutation.isPending ? (
                "Submitting..."
              ) : canSubmit ? (
                <>
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Submit Attendance
                </>
              ) : (
                "Complete Verification Steps"
              )}
            </Button>

            {canSubmit && !attendanceMutation.isPending && (
              <p className="text-center text-sm text-green-500 font-medium">
                ✓ All verifications complete! Ready to submit.
              </p>
            )}
          </>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No active classes at the moment.</p>
          </Card>
        )}
      </div>

      <AttendanceSuccessModal
        open={showSuccess}
        onOpenChange={setShowSuccess}
        className={currentClass?.name || "Class"}
      />
    </div>
  );
}
