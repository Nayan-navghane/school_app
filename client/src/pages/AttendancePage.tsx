import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar, CheckCircle, XCircle, Clock, Save } from "lucide-react";

export default function AttendancePage() {
  const [selectedGrade, setSelectedGrade] = useState("Grade 10");
  const [selectedSection, setSelectedSection] = useState("Section A");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  // todo: remove mock functionality
  const [attendance, setAttendance] = useState<{[key: string]: 'present' | 'absent' | 'late'}>({
    "1": "present",
    "2": "present", 
    "3": "absent",
    "4": "late",
    "5": "present",
    "6": "present"
  });

  const mockStudents = [
    { id: "1", name: "Alice Johnson", rollNumber: "10A001" },
    { id: "2", name: "Bob Smith", rollNumber: "10A002" },
    { id: "3", name: "Carol Davis", rollNumber: "10A003" },
    { id: "4", name: "David Wilson", rollNumber: "10A004" },
    { id: "5", name: "Emma Brown", rollNumber: "10A005" },
    { id: "6", name: "Frank Miller", rollNumber: "10A006" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present": return "bg-green-100 text-green-800";
      case "absent": return "bg-red-100 text-red-800";
      case "late": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present": return <CheckCircle className="h-4 w-4" />;
      case "absent": return <XCircle className="h-4 w-4" />;
      case "late": return <Clock className="h-4 w-4" />;
      default: return null;
    }
  };

  const updateAttendance = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSaveAttendance = () => {
    console.log('Saving attendance:', {
      grade: selectedGrade,
      section: selectedSection,
      date: selectedDate,
      attendance
    });
  };

  const handleMarkAllPresent = () => {
    const allPresent = mockStudents.reduce((acc, student) => {
      acc[student.id] = 'present';
      return acc;
    }, {} as {[key: string]: 'present' | 'absent' | 'late'});
    setAttendance(allPresent);
  };

  const getTotalStats = () => {
    const present = Object.values(attendance).filter(status => status === 'present').length;
    const absent = Object.values(attendance).filter(status => status === 'absent').length;
    const late = Object.values(attendance).filter(status => status === 'late').length;
    return { present, absent, late };
  };

  const stats = getTotalStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Attendance</h1>
          <p className="text-muted-foreground">Mark student attendance for classes</p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleMarkAllPresent}
            data-testid="button-mark-all-present"
          >
            Mark All Present
          </Button>
          <Button onClick={handleSaveAttendance} data-testid="button-save-attendance">
            <Save className="h-4 w-4 mr-2" />
            Save Attendance
          </Button>
        </div>
      </div>

      {/* Selection Controls */}
      <div className="flex gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Grade</label>
          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-40" data-testid="select-attendance-grade">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Grade 9">Grade 9</SelectItem>
              <SelectItem value="Grade 10">Grade 10</SelectItem>
              <SelectItem value="Grade 11">Grade 11</SelectItem>
              <SelectItem value="Grade 12">Grade 12</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Section</label>
          <Select value={selectedSection} onValueChange={setSelectedSection}>
            <SelectTrigger className="w-40" data-testid="select-attendance-section">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Section A">Section A</SelectItem>
              <SelectItem value="Section B">Section B</SelectItem>
              <SelectItem value="Section C">Section C</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            data-testid="input-attendance-date"
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Present</p>
                <p className="text-2xl font-bold text-green-600">{stats.present}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Absent</p>
                <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Late</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {selectedGrade} - {selectedSection} Attendance ({selectedDate})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockStudents.map((student) => (
              <div 
                key={student.id} 
                className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                data-testid={`row-attendance-${student.id}`}
              >
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">Roll: {student.rollNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(attendance[student.id])}>
                    {getStatusIcon(attendance[student.id])}
                    <span className="ml-1">{attendance[student.id]}</span>
                  </Badge>
                  
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant={attendance[student.id] === 'present' ? 'default' : 'outline'}
                      onClick={() => updateAttendance(student.id, 'present')}
                      data-testid={`button-present-${student.id}`}
                    >
                      Present
                    </Button>
                    <Button
                      size="sm"
                      variant={attendance[student.id] === 'late' ? 'default' : 'outline'}
                      onClick={() => updateAttendance(student.id, 'late')}
                      data-testid={`button-late-${student.id}`}
                    >
                      Late
                    </Button>
                    <Button
                      size="sm"
                      variant={attendance[student.id] === 'absent' ? 'default' : 'outline'}
                      onClick={() => updateAttendance(student.id, 'absent')}
                      data-testid={`button-absent-${student.id}`}
                    >
                      Absent
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}