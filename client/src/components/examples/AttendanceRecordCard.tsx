import { AttendanceRecordCard } from '../AttendanceRecordCard'

export default function AttendanceRecordCardExample() {
  return (
    <div className="space-y-3 max-w-2xl">
      <AttendanceRecordCard
        className="Computer Science 101"
        time="09:00 AM"
        date="Oct 27, 2025"
        status="present"
        testId="record-1"
      />
      <AttendanceRecordCard
        className="Mathematics"
        time="11:30 AM"
        date="Oct 26, 2025"
        status="late"
        testId="record-2"
      />
      <AttendanceRecordCard
        className="Physics Lab"
        time="02:00 PM"
        date="Oct 25, 2025"
        status="absent"
        testId="record-3"
      />
    </div>
  )
}
