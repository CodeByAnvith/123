import { StudentHeader } from "@/components/StudentHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Mail,
  GraduationCap,
  Building2,
  Settings,
  LogOut,
  Bell,
  Globe,
} from "lucide-react";

export default function Profile() {
  //todo: remove mock functionality
  const studentData = {
    name: "Ashish Kumar",
    studentId: "CS2021042",
    email: "ashish.kumar@college.edu",
    className: "Computer Science - Year 3",
    department: "Engineering",
    avatarUrl: "",
  };

  const settingsOptions = [
    { icon: Bell, label: "Notifications", testId: "button-notifications" },
    { icon: Globe, label: "Language", testId: "button-language" },
    { icon: Settings, label: "Preferences", testId: "button-preferences" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <StudentHeader greeting="Your" studentName="Profile" />
      
      <div className="max-w-2xl mx-auto px-4 -mt-4 space-y-6">
        <Card className="p-6">
          <div className="flex flex-col items-center gap-4 mb-6">
            <Avatar className="w-24 h-24 border-4 border-primary/20">
              <AvatarImage src={studentData.avatarUrl} />
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                {studentData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h2 className="text-2xl font-bold" data-testid="text-student-name">
                {studentData.name}
              </h2>
              <p className="text-muted-foreground" data-testid="text-student-id">
                {studentData.studentId}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium" data-testid="text-email">
                  {studentData.email}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <GraduationCap className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Class</p>
                <p className="text-sm font-medium" data-testid="text-class">
                  {studentData.className}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Department</p>
                <p className="text-sm font-medium" data-testid="text-department">
                  {studentData.department}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div>
          <h3 className="font-semibold mb-3">Settings</h3>
          <Card className="divide-y divide-border">
            {settingsOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.label}
                  className="w-full flex items-center gap-3 p-4 hover-elevate active-elevate-2 transition-colors text-left"
                  onClick={() => console.log(option.label, "clicked")}
                  data-testid={option.testId}
                >
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="flex-1">{option.label}</span>
                  <span className="text-muted-foreground">›</span>
                </button>
              );
            })}
          </Card>
        </div>

        <Button
          variant="destructive"
          className="w-full"
          onClick={() => console.log("Logout clicked")}
          data-testid="button-logout"
        >
          <LogOut className="h-5 w-5 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
