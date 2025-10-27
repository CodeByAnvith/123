import { FingerprintScanner } from '../FingerprintScanner'

export default function FingerprintScannerExample() {
  return (
    <div className="max-w-md mx-auto">
      <FingerprintScanner
        onScanComplete={(success) => console.log('Scan completed:', success)}
      />
    </div>
  )
}
