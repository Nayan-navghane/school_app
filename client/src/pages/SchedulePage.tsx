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
import { Calendar, Clock, Plus } from "lucide-react";

export default function SchedulePage() {
  const [selectedGrade, setSelectedGrade] = useState("Grade 10");
  const [selectedSection, setSelectedSection] = useState("Section A");

  // todo: remove mock functionality
  const timeSlots = [
    "8:00 - 8:45",
    "8:45 - 9:30", 
    "9:30 - 10:15",
    "10:15 - 10:30", // Break
    "10:30 - 11:15",
    "11:15 - 12:00",
    "12:00 - 12:45",
    "12:45 - 1:30", // Lunch
    "1:30 - 2:15",
    "2:15 - 3:00"
  ];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const mockSchedule = {
    "Monday": {
      "8:00 - 8:45": { subject: "Mathematics", teacher: "Prof. Chen", room: "101" },
      "8:45 - 9:30": { subject: "Physics", teacher: "Dr. Johnson", room: "201" },
      "9:30 - 10:15": { subject: "English", teacher: "Ms. Rodriguez", room: "102" },
      "10:15 - 10:30": { subject: "Break", teacher: "", room: "" },
      "10:30 - 11:15": { subject: "Chemistry", teacher: "Dr. Johnson", room: "203" },
      "11:15 - 12:00": { subject: "History", teacher: "Mr. Thompson", room: "104" },
      "12:00 - 12:45": { subject: "Biology", teacher: "Ms. Wilson", room: "202" },
      "12:45 - 1:30": { subject: "Lunch Break", teacher: "", room: "" },
      "1:30 - 2:15": { subject: "Physical Education", teacher: "Coach Davis", room: "Gym" },
      "2:15 - 3:00": { subject: "Computer Science", teacher: "Mr. Parker", room: "Lab 1" }
    },
    "Tuesday": {
      "8:00 - 8:45": { subject: "English", teacher: "Ms. Rodriguez", room: "102" },
      "8:45 - 9:30": { subject: "Mathematics", teacher: "Prof. Chen", room: "101" },
      "9:30 - 10:15": { subject: "Chemistry", teacher: "Dr. Johnson", room: "203" },
      "10:15 - 10:30": { subject: "Break", teacher: "", room: "" },
      "10:30 - 11:15": { subject: "Physics", teacher: "Dr. Johnson", room: "201" },
      "11:15 - 12:00": { subject: "Geography", teacher: "Ms. Brown", room: "105" },
      "12:00 - 12:45": { subject: "Art", teacher: "Ms. Taylor", room: "Art Room" },
      "12:45 - 1:30": { subject: "Lunch Break", teacher: "", room: "" },
      "1:30 - 2:15": { subject: "History", teacher: "Mr. Thompson", room: "104" },
      "2:15 - 3:00": { subject: "Music", teacher: "Mr. Anderson", room: "Music Room" }
    },
    // Similar data for other days...
  };

  const getSubjectColor = (subject: string) => {
    const colors: { [key: string]: string } = {
      "Mathematics": "bg-blue-100 text-blue-800",
      "Physics": "bg-purple-100 text-purple-800", 
      "Chemistry": "bg-green-100 text-green-800",
      "Biology": "bg-emerald-100 text-emerald-800",
      "English": "bg-orange-100 text-orange-800",
      "History": "bg-yellow-100 text-yellow-800",
      "Geography": "bg-teal-100 text-teal-800",
      "Computer Science": "bg-indigo-100 text-indigo-800",
      "Physical Education": "bg-red-100 text-red-800",
      "Art": "bg-pink-100 text-pink-800",
      "Music": "bg-violet-100 text-violet-800"
    };
    return colors[subject] || "bg-gray-100 text-gray-800";
  };

  const isBreakTime = (subject: string) => {
    return subject === "Break" || subject === "Lunch Break";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Class Schedule</h1>
          <p className="text-muted-foreground">View and manage class timetables</p>
        </div>
        
        <Button data-testid="button-add-schedule">
          <Plus className="h-4 w-4 mr-2" />
          Add Period
        </Button>
      </div>

      {/* Grade and Section Selection */}
      <div className="flex gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Grade</label>
          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-40" data-testid="select-schedule-grade">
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
            <SelectTrigger className="w-40" data-testid="select-schedule-section">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Section A">Section A</SelectItem>
              <SelectItem value="Section B">Section B</SelectItem>
              <SelectItem value="Section C">Section C</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Schedule Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {selectedGrade} - {selectedSection} Timetable
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-2 bg-muted font-medium text-left w-32">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Time
                    </div>
                  </th>
                  {days.map((day) => (
                    <th key={day} className="border p-2 bg-muted font-medium text-center">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((timeSlot) => (
                  <tr key={timeSlot}>
                    <td className="border p-2 font-medium text-sm bg-muted/50">
                      {timeSlot}
                    </td>
                    {days.map((day) => {
                      const period = mockSchedule[day]?.[timeSlot];
                      
                      if (!period) {
                        return (
                          <td key={`${day}-${timeSlot}`} className="border p-2 text-center text-muted-foreground">
                            <Button
                              variant="ghost" 
                              size="sm"
                              className="w-full h-full min-h-16"
                              data-testid={`button-add-period-${day}-${timeSlot}`}
                            >
                              + Add
                            </Button>
                          </td>
                        );
                      }

                      if (isBreakTime(period.subject)) {
                        return (
                          <td key={`${day}-${timeSlot}`} className="border p-2 text-center">
                            <div className="bg-gray-100 p-2 rounded text-sm font-medium text-gray-600">
                              {period.subject}
                            </div>
                          </td>
                        );
                      }

                      return (
                        <td key={`${day}-${timeSlot}`} className="border p-2">
                          <div className="space-y-1">
                            <Badge className={getSubjectColor(period.subject)}>
                              {period.subject}
                            </Badge>
                            <div className="text-xs text-muted-foreground">
                              {period.teacher}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Room: {period.room}
                            </div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}