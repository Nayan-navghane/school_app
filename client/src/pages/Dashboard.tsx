import { Users, GraduationCap, BookOpen, Calendar, UserPlus, FileText } from "lucide-react";
import StatsCard from "@/components/StatsCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  // todo: remove mock functionality
  const mockStats = [
    {
      title: "Total Students",
      value: 1247,
      description: "Active enrolled students",
      icon: GraduationCap,
      trend: { value: 12, isPositive: true }
    },
    {
      title: "Total Teachers",
      value: 87,
      description: "Active teaching staff",
      icon: Users,
      trend: { value: 3, isPositive: true }
    },
    {
      title: "Total Classes",
      value: 45,
      description: "Across all grades",
      icon: BookOpen,
    },
    {
      title: "Pending Admissions",
      value: 23,
      description: "Applications to review",
      icon: UserPlus,
      trend: { value: 8, isPositive: false }
    }
  ];

  const recentActivities = [
    { action: "New student enrolled", subject: "John Smith - Grade 10A", time: "2 hours ago" },
    { action: "Report card generated", subject: "Grade 9B - Math Assessment", time: "4 hours ago" },
    { action: "Teacher added", subject: "Sarah Johnson - Physics", time: "1 day ago" },
    { action: "Attendance marked", subject: "Grade 11C - Complete", time: "2 days ago" },
  ];

  const quickActions = [
    { label: "Add Student", icon: UserPlus, action: () => console.log('Add student clicked') },
    { label: "Create Paper", icon: FileText, action: () => console.log('Create paper clicked') },
    { label: "Mark Attendance", icon: Calendar, action: () => console.log('Mark attendance clicked') },
    { label: "Generate Report", icon: BookOpen, action: () => console.log('Generate report clicked') },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to SchoolHub Management System</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockStats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start gap-2"
                onClick={action.action}
                data-testid={`button-quick-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <action.icon className="h-4 w-4" />
                {action.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="border-l-2 border-primary pl-3 space-y-1">
                <p className="font-medium text-sm">{activity.action}</p>
                <p className="text-sm text-muted-foreground">{activity.subject}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}