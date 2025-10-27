import { ThemeToggle } from "./ThemeToggle";

interface StudentHeaderProps {
  greeting?: string;
  studentName?: string;
}

export function StudentHeader({ greeting = "Good Morning", studentName = "Student" }: StudentHeaderProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-primary text-primary-foreground rounded-b-3xl p-6 pb-8 shadow-md">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1" data-testid="text-greeting">
            {greeting}, {studentName}!
          </h1>
          <p className="text-sm opacity-90" data-testid="text-current-date">
            {currentDate}
          </p>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
}
