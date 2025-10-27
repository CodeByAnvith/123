import { Card } from "@/components/ui/card";
import { Fingerprint } from "lucide-react";
import { useState } from "react";

interface FingerprintScannerProps {
  onScanComplete?: (success: boolean) => void;
  isScanning?: boolean;
  testId?: string;
}

export function FingerprintScanner({
  onScanComplete,
  isScanning = false,
  testId = "fingerprint-scanner",
}: FingerprintScannerProps) {
  const [localScanning, setLocalScanning] = useState(isScanning);

  const handleScan = () => {
    setLocalScanning(true);
    setTimeout(() => {
      setLocalScanning(false);
      onScanComplete?.(true);
    }, 2000);
  };

  return (
    <Card className="p-8" data-testid={testId}>
      <div className="flex flex-col items-center gap-6">
        <div
          className={`relative p-8 rounded-full bg-primary/10 cursor-pointer transition-all ${
            localScanning ? "animate-pulse" : "hover-elevate active-elevate-2"
          }`}
          onClick={!localScanning ? handleScan : undefined}
          data-testid={`${testId}-button`}
        >
          <Fingerprint className="h-20 w-20 text-primary" />
          {localScanning && (
            <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-50" />
          )}
        </div>
        <div className="text-center">
          <h3 className="font-semibold text-lg mb-1">
            {localScanning ? "Scanning..." : "Touch to Scan"}
          </h3>
          <p className="text-sm text-muted-foreground">
            {localScanning
              ? "Verifying your fingerprint"
              : "Place your finger on the sensor"}
          </p>
        </div>
      </div>
    </Card>
  );
}
