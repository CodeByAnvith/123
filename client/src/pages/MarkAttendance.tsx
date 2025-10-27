import { useState } from "react";
import { StudentHeader } from "@/components/StudentHeader";
import { GPSStatusCard } from "@/components/GPSStatusCard";
import { FingerprintScanner } from "@/components/FingerprintScanner";
import { AttendanceSuccessModal } from "@/components/AttendanceSuccessModal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle2 } from "lucide-react";

export default function MarkAttendance() {
  const [gpsVerified, setGpsVerified] = useState(false);
  const [fingerprintVerified, setFingerprintVerified] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //todo: remove mock functionality
  const handleGPSCheck = () => {
    console.log("Checking GPS location...");
    setTimeout(() => {
      setGpsVerified(true);
    }, 1000);
  };

  const handleFingerprintScan = (success: boolean) => {
    console.log("Fingerprint scan result:", success);
    setFingerprintVerified(success);
  };

  const handleSubmit = () => {
    console.log("Submitting attendance...");
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  const canSubmit = gpsVerified && fingerprintVerified;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <StudentHeader greeting="Mark Your" studentName="Attendance" />
      
      <div className="max-w-2xl mx-auto px-4 -mt-4 space-y-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Current Class</h2>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-3 rounded-2xl">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold" data-testid="text-current-class">
                Computer Science 101
              </p>
              <p className="text-sm text-muted-foreground">Room 204 • 9:00 AM</p>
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
            locationName="Room 204"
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
          disabled={!canSubmit || isSubmitting}
          onClick={handleSubmit}
          data-testid="button-submit-attendance"
        >
          {isSubmitting ? (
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

        {canSubmit && !isSubmitting && (
          <p className="text-center text-sm text-green-500 font-medium">
            ✓ All verifications complete! Ready to submit.
          </p>
        )}
      </div>

      <AttendanceSuccessModal
        open={showSuccess}
        onOpenChange={setShowSuccess}
        className="Computer Science 101"
      />
    </div>
  );
}
