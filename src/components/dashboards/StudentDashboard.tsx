import { BookOpen, ClipboardCheck, FileText, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your academic progress</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value="0%" icon={ClipboardCheck} color="primary" />
        <StatCard title="Subjects" value={0} icon={BookOpen} color="accent" />
        <StatCard title="Notes Available" value={0} icon={FileText} color="success" />
        <StatCard title="Avg. Score" value="N/A" icon={TrendingUp} color="destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Attendance Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Overall Attendance</span>
                <span className="font-medium text-foreground">0%</span>
              </div>
              <Progress value={0} className="h-2" />
            </div>
            <p className="text-xs text-muted-foreground">Attendance data will appear once records are available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">No announcements</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
