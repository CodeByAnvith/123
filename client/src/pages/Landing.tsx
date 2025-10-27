import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link } from "wouter";
import { MapPin, Fingerprint, Clock, BarChart3, Users, Shield } from "lucide-react";
import studentImage from "@assets/generated_images/Student_with_smartphone_doodle_cb1aac60.png";

export default function Landing() {
  const features = [
    {
      icon: MapPin,
      title: "GPS Tracking",
      description: "Verify student location within classroom boundaries",
    },
    {
      icon: Fingerprint,
      title: "Biometric Auth",
      description: "Secure fingerprint authentication for identity verification",
    },
    {
      icon: Clock,
      title: "Real-time Tracking",
      description: "Instant attendance recording with timestamp verification",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Comprehensive attendance reports and statistics",
    },
    {
      icon: Users,
      title: "Class Management",
      description: "Organize and manage multiple classes efficiently",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security for attendance data",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <MapPin className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">Smart Attendance</h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Intelligent Classroom Attendance Monitoring
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Modern attendance tracking with GPS verification and fingerprint
                authentication. Simplify classroom management for the digital age.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full sm:w-auto"
                    data-testid="button-student-login"
                  >
                    Student Login
                  </Button>
                </Link>
                <Link href="/admin">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-primary/20 border-primary-foreground/20 hover:bg-primary/30"
                    data-testid="button-admin-login"
                  >
                    Admin Dashboard
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={studentImage}
                alt="Student with smartphone"
                className="w-80 h-80 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Key Features</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powered by cutting-edge technology to ensure accurate and secure
              attendance tracking
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover-elevate"
                  data-testid={`feature-${index}`}
                >
                  <div className="bg-primary/10 p-3 rounded-2xl w-fit mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-4">How It Works</h3>
            <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
              Simple three-step process for marking attendance
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold text-lg mb-2">Verify Location</h4>
              <p className="text-sm text-muted-foreground">
                GPS confirms you're within classroom boundaries
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold text-lg mb-2">Scan Fingerprint</h4>
              <p className="text-sm text-muted-foreground">
                Authenticate with your device's fingerprint sensor
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold text-lg mb-2">Attendance Marked</h4>
              <p className="text-sm text-muted-foreground">
                Instantly recorded with timestamp and verification
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            Presented by Team Mr. Rids - Ashish Kumar & Muneer Ahemad
          </p>
        </div>
      </footer>
    </div>
  );
}
