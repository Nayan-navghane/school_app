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
import { Input } from "@/components/ui/input";
import { Search, Download, FileText, Send, Eye } from "lucide-react";

export default function ReportCardPage() {
  const [selectedGrade, setSelectedGrade] = useState("Grade 10");
  const [selectedSection, setSelectedSection] = useState("Section A");
  const [selectedExam, setSelectedExam] = useState("Mid-term");
  const [searchTerm, setSearchTerm] = useState("");

  // todo: remove mock functionality
  const mockReportCards = [
    {
      studentId: "1",
      studentName: "Alice Johnson",
      rollNumber: "10A001",
      subjects: [
        { name: "Mathematics", marks: 85, totalMarks: 100, grade: "A" },
        { name: "Physics", marks: 78, totalMarks: 100, grade: "B+" },
        { name: "Chemistry", marks: 92, totalMarks: 100, grade: "A+" },
        { name: "English", marks: 88, totalMarks: 100, grade: "A" },
        { name: "Biology", marks: 76, totalMarks: 100, grade: "B+" }
      ],
      totalMarks: 419,
      percentage: 83.8,
      overallGrade: "A",
      rank: 2,
      attendance: 95
    },
    {
      studentId: "2",
      studentName: "Bob Smith", 
      rollNumber: "10A002",
      subjects: [
        { name: "Mathematics", marks: 92, totalMarks: 100, grade: "A+" },
        { name: "Physics", marks: 89, totalMarks: 100, grade: "A" },
        { name: "Chemistry", marks: 95, totalMarks: 100, grade: "A+" },
        { name: "English", marks: 85, totalMarks: 100, grade: "A" },
        { name: "Biology", marks: 88, totalMarks: 100, grade: "A" }
      ],
      totalMarks: 449,
      percentage: 89.8,
      overallGrade: "A+",
      rank: 1,
      attendance: 98
    },
    {
      studentId: "3",
      studentName: "Carol Davis",
      rollNumber: "10A003",
      subjects: [
        { name: "Mathematics", marks: 72, totalMarks: 100, grade: "B" },
        { name: "Physics", marks: 68, totalMarks: 100, grade: "B" },
        { name: "Chemistry", marks: 75, totalMarks: 100, grade: "B+" },
        { name: "English", marks: 82, totalMarks: 100, grade: "A" },
        { name: "Biology", marks: 70, totalMarks: 100, grade: "B" }
      ],
      totalMarks: 367,
      percentage: 73.4,
      overallGrade: "B+",
      rank: 5,
      attendance: 88
    }
  ];

  const getGradeColor = (grade: string) => {
    const colors: { [key: string]: string } = {
      'A+': 'bg-green-100 text-green-800',
      'A': 'bg-blue-100 text-blue-800',
      'B+': 'bg-yellow-100 text-yellow-800',
      'B': 'bg-orange-100 text-orange-800',
      'C': 'bg-red-100 text-red-800'
    };
    return colors[grade] || 'bg-gray-100 text-gray-800';
  };

  const filteredReportCards = mockReportCards.filter(report =>
    report.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateReport = (studentId: string) => {
    console.log('Generating report for student:', studentId);
  };

  const handleViewReport = (studentId: string) => {
    console.log('Viewing report for student:', studentId);
  };

  const handleSendReport = (studentId: string) => {
    console.log('Sending report to parent for student:', studentId);
  };

  const handleGenerateAllReports = () => {
    console.log('Generating reports for all students in class');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Report Cards</h1>
          <p className="text-muted-foreground">Generate and manage student report cards</p>
        </div>
        
        <Button onClick={handleGenerateAllReports} data-testid="button-generate-all-reports">
          <FileText className="h-4 w-4 mr-2" />
          Generate All Reports
        </Button>
      </div>

      {/* Selection Controls */}
      <div className="flex gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Grade</label>
          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-40" data-testid="select-report-grade">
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
            <SelectTrigger className="w-40" data-testid="select-report-section">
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
          <label className="text-sm font-medium">Exam</label>
          <Select value={selectedExam} onValueChange={setSelectedExam}>
            <SelectTrigger className="w-40" data-testid="select-report-exam">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Mid-term">Mid-term</SelectItem>
              <SelectItem value="Final">Final</SelectItem>
              <SelectItem value="Monthly Test">Monthly Test</SelectItem>
              <SelectItem value="Annual">Annual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 flex-1">
          <label className="text-sm font-medium">Search Students</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search-reports"
            />
          </div>
        </div>
      </div>

      {/* Report Cards List */}
      <div className="space-y-4">
        {filteredReportCards.map((report) => (
          <Card key={report.studentId} className="hover-elevate" data-testid={`card-report-${report.studentId}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {report.studentName}
                    <Badge className={getGradeColor(report.overallGrade)}>
                      {report.overallGrade}
                    </Badge>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Roll: {report.rollNumber} | Rank: {report.rank} | Attendance: {report.attendance}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{report.percentage}%</p>
                  <p className="text-sm text-muted-foreground">{report.totalMarks}/500</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              {/* Subject Grades */}
              <div className="space-y-2 mb-4">
                <h4 className="font-medium">Subject-wise Performance</h4>
                <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                  {report.subjects.map((subject, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <span className="text-sm font-medium">{subject.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{subject.marks}/{subject.totalMarks}</span>
                        <Badge size="sm" className={getGradeColor(subject.grade)}>
                          {subject.grade}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleViewReport(report.studentId)}
                  data-testid={`button-view-report-${report.studentId}`}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleGenerateReport(report.studentId)}
                  data-testid={`button-generate-report-${report.studentId}`}
                >
                  <Download className="h-3 w-3 mr-1" />
                  Download PDF
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleSendReport(report.studentId)}
                  data-testid={`button-send-report-${report.studentId}`}
                >
                  <Send className="h-3 w-3 mr-1" />
                  Send to Parent
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReportCards.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No report cards found for the selected criteria.</p>
        </div>
      )}
    </div>
  );
}