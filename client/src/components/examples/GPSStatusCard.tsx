import { GPSStatusCard } from '../GPSStatusCard'

export default function GPSStatusCardExample() {
  return (
    <div className="space-y-4 max-w-2xl">
      <GPSStatusCard
        isInRange={true}
        locationName="Computer Lab A"
        testId="gps-in-range"
      />
      <GPSStatusCard
        isInRange={false}
        distance={150}
        locationName="Lecture Hall B"
        testId="gps-out-range"
      />
    </div>
  )
}
