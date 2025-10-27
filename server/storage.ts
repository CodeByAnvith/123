import {
  type Student,
  type InsertStudent,
  type Class,
  type InsertClass,
  type AttendanceRecord,
  type InsertAttendanceRecord,
  students,
  classes,
  attendanceRecords,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getStudent(id: string): Promise<Student | undefined>;
  getStudentByStudentId(studentId: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  getAllStudents(): Promise<Student[]>;

  getClass(id: string): Promise<Class | undefined>;
  getClassByCode(code: string): Promise<Class | undefined>;
  createClass(classData: InsertClass): Promise<Class>;
  getAllClasses(): Promise<Class[]>;

  createAttendanceRecord(record: InsertAttendanceRecord): Promise<AttendanceRecord>;
  getAttendanceRecordsByStudent(studentId: string): Promise<AttendanceRecord[]>;
  getAttendanceRecordsByClass(classId: string): Promise<AttendanceRecord[]>;
  getAllAttendanceRecords(): Promise<AttendanceRecord[]>;
  getTodayAttendanceStats(): Promise<{
    total: number;
    present: number;
    absent: number;
    late: number;
  }>;
}

export class MemStorage implements IStorage {
  private studentsMap: Map<string, Student>;
  private classesMap: Map<string, Class>;
  private attendanceRecordsMap: Map<string, AttendanceRecord>;

  constructor() {
    this.studentsMap = new Map();
    this.classesMap = new Map();
    this.attendanceRecordsMap = new Map();
    this.seedData();
  }

  private seedData() {
    const student: Student = {
      id: randomUUID(),
      studentId: "CS2021042",
      name: "Ashish Kumar",
      email: "ashish.kumar@college.edu",
      className: "Computer Science - Year 3",
      department: "Engineering",
      avatarUrl: null,
    };
    this.studentsMap.set(student.id, student);

    const classesData: InsertClass[] = [
      {
        name: "OOSE",
        code: "CS401",
        department: "Computer Science",
        schedule: "Mon, Wed 9:00 AM",
        latitude: "28.6139",
        longitude: "77.2090",
        radius: 50,
      },
      {
        name: "CC",
        code: "CS402",
        department: "Computer Science",
        schedule: "Tue, Thu 11:30 AM",
        latitude: "28.6140",
        longitude: "77.2091",
        radius: 50,
      },
      {
        name: "WAD",
        code: "CS403",
        department: "Computer Science",
        schedule: "Mon, Wed 2:00 PM",
        latitude: "28.6141",
        longitude: "77.2092",
        radius: 50,
      },
      {
        name: "ADA",
        code: "CS404",
        department: "Computer Science",
        schedule: "Tue, Thu 10:00 AM",
        latitude: "28.6142",
        longitude: "77.2093",
        radius: 50,
      },
      {
        name: "BCS",
        code: "CS405",
        department: "Computer Science",
        schedule: "Fri 1:00 PM",
        latitude: "28.6143",
        longitude: "77.2094",
        radius: 50,
      },
    ];

    classesData.forEach((classData) => {
      const id = randomUUID();
      const newClass: Class = { ...classData, id, radius: classData.radius ?? 50 };
      this.classesMap.set(id, newClass);
    });

    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

    const classIds = Array.from(this.classesMap.values()).map((c) => c.id);
    
    const mockRecords: Omit<InsertAttendanceRecord, "timestamp">[] = [
      {
        studentId: student.studentId,
        classId: classIds[0],
        status: "present",
        latitude: "28.6139",
        longitude: "77.2090",
        verified: true,
      },
      {
        studentId: student.studentId,
        classId: classIds[1],
        status: "present",
        latitude: "28.6140",
        longitude: "77.2091",
        verified: true,
      },
      {
        studentId: student.studentId,
        classId: classIds[2],
        status: "late",
        latitude: "28.6141",
        longitude: "77.2092",
        verified: true,
      },
    ];

    mockRecords.forEach((record, index) => {
      const id = randomUUID();
      const timestamp = index === 0 ? today : index === 1 ? yesterday : twoDaysAgo;
      const attendanceRecord: AttendanceRecord = {
        id,
        ...record,
        latitude: record.latitude ?? null,
        longitude: record.longitude ?? null,
        verified: record.verified ?? true,
        timestamp,
      };
      this.attendanceRecordsMap.set(id, attendanceRecord);
    });
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.studentsMap.get(id);
  }

  async getStudentByStudentId(studentId: string): Promise<Student | undefined> {
    return Array.from(this.studentsMap.values()).find(
      (student) => student.studentId === studentId
    );
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = randomUUID();
    const student: Student = { 
      ...insertStudent, 
      id,
      avatarUrl: insertStudent.avatarUrl ?? null 
    };
    this.studentsMap.set(id, student);
    return student;
  }

  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.studentsMap.values());
  }

  async getClass(id: string): Promise<Class | undefined> {
    return this.classesMap.get(id);
  }

  async getClassByCode(code: string): Promise<Class | undefined> {
    return Array.from(this.classesMap.values()).find(
      (classData) => classData.code === code
    );
  }

  async createClass(insertClass: InsertClass): Promise<Class> {
    const id = randomUUID();
    const classData: Class = { 
      ...insertClass, 
      id,
      radius: insertClass.radius ?? 50 
    };
    this.classesMap.set(id, classData);
    return classData;
  }

  async getAllClasses(): Promise<Class[]> {
    return Array.from(this.classesMap.values());
  }

  async createAttendanceRecord(
    insertRecord: InsertAttendanceRecord
  ): Promise<AttendanceRecord> {
    const id = randomUUID();
    const record: AttendanceRecord = {
      id,
      ...insertRecord,
      latitude: insertRecord.latitude ?? null,
      longitude: insertRecord.longitude ?? null,
      verified: insertRecord.verified ?? true,
      timestamp: new Date(),
    };
    this.attendanceRecordsMap.set(id, record);
    return record;
  }

  async getAttendanceRecordsByStudent(studentId: string): Promise<AttendanceRecord[]> {
    return Array.from(this.attendanceRecordsMap.values())
      .filter((record) => record.studentId === studentId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async getAttendanceRecordsByClass(classId: string): Promise<AttendanceRecord[]> {
    return Array.from(this.attendanceRecordsMap.values()).filter(
      (record) => record.classId === classId
    );
  }

  async getAllAttendanceRecords(): Promise<AttendanceRecord[]> {
    return Array.from(this.attendanceRecordsMap.values()).sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
  }

  async getTodayAttendanceStats(): Promise<{
    total: number;
    present: number;
    absent: number;
    late: number;
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayRecords = Array.from(this.attendanceRecordsMap.values()).filter(
      (record) => {
        const recordDate = new Date(record.timestamp);
        return recordDate >= today && recordDate < tomorrow;
      }
    );

    return {
      total: this.studentsMap.size,
      present: todayRecords.filter((r) => r.status === "present").length,
      absent: todayRecords.filter((r) => r.status === "absent").length,
      late: todayRecords.filter((r) => r.status === "late").length,
    };
  }
}

export const storage = new MemStorage();
