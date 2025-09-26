import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Filter } from "lucide-react";
import TeacherCard from "@/components/TeacherCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import TeacherForm from "@/components/TeacherForm";

export default function TeachersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // todo: remove mock functionality
  const mockTeachers = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@school.edu",
      phone: "+1 234 567 8901",
      subjects: ["Physics", "Chemistry"],
      department: "Science",
      employeeId: "EMP001",
      status: "active" as const,
      experience: "8 years"
    },
    {
      id: "2",
      name: "Prof. Michael Chen",
      email: "michael.chen@school.edu", 
      phone: "+1 234 567 8902",
      subjects: ["Mathematics", "Statistics"],
      department: "Mathematics",
      employeeId: "EMP002",
      status: "active" as const,
      experience: "12 years"
    },
    {
      id: "3",
      name: "Ms. Emily Rodriguez",
      email: "emily.rodriguez@school.edu",
      phone: "+1 234 567 8903",
      subjects: ["English Literature", "Creative Writing"],
      department: "English",
      employeeId: "EMP003", 
      status: "on_leave" as const,
      experience: "5 years"
    },
    {
      id: "4",
      name: "Mr. David Thompson",
      email: "david.thompson@school.edu",
      phone: "+1 234 567 8904",
      subjects: ["History", "Social Studies"], 
      department: "Social Sciences",
      employeeId: "EMP004",
      status: "active" as const,
      experience: "15 years"
    }
  ];

  const filteredTeachers = mockTeachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subjects.some(subject => subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddTeacher = (teacherData: any) => {
    console.log('Adding new teacher:', teacherData);
    setIsAddDialogOpen(false);
  };

  const handleEditTeacher = (teacher: any) => {
    console.log('Editing teacher:', teacher);
  };

  const handleDeleteTeacher = (teacherId: string) => {
    console.log('Deleting teacher:', teacherId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teachers</h1>
          <p className="text-muted-foreground">Manage teaching staff and their information</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-teacher">
              <Plus className="h-4 w-4 mr-2" />
              Add Teacher
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Teacher</DialogTitle>
            </DialogHeader>
            <TeacherForm onSubmit={handleAddTeacher} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search teachers by name, employee ID, department, or subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-teachers"
          />
        </div>
        <Button variant="outline" data-testid="button-filter-teachers">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Teachers Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTeachers.map((teacher) => (
          <TeacherCard
            key={teacher.id}
            teacher={teacher}
            onEdit={handleEditTeacher}
            onDelete={handleDeleteTeacher}
          />
        ))}
      </div>

      {filteredTeachers.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No teachers found matching your search.</p>
        </div>
      )}
    </div>
  );
}