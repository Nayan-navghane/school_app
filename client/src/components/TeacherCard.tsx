import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Edit, Trash2, BookOpen } from "lucide-react";

interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  department: string;
  employeeId: string;
  status: "active" | "inactive" | "on_leave";
  avatar?: string;
  experience: string;
}

interface TeacherCardProps {
  teacher: Teacher;
  onEdit?: (teacher: Teacher) => void;
  onDelete?: (teacherId: string) => void;
}

export default function TeacherCard({ teacher, onEdit, onDelete }: TeacherCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "inactive": return "bg-red-100 text-red-800";
      case "on_leave": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleEdit = () => {
    console.log('Edit teacher triggered', teacher.id);
    onEdit?.(teacher);
  };

  const handleDelete = () => {
    console.log('Delete teacher triggered', teacher.id);
    onDelete?.(teacher.id);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-teacher-${teacher.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={teacher.avatar} />
              <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold" data-testid={`text-teacher-name-${teacher.id}`}>
                {teacher.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                ID: {teacher.employeeId}
              </p>
            </div>
          </div>
          <Badge className={getStatusColor(teacher.status)}>
            {teacher.status.replace('_', ' ')}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Department:</span>
            <span>{teacher.department}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <BookOpen className="h-3 w-3" />
            <span>{teacher.subjects.join(", ")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Experience:</span>
            <span>{teacher.experience}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-3 w-3" />
            <span>{teacher.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-3 w-3" />
            <span>{teacher.phone}</span>
          </div>
        </div>
        
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleEdit}
            data-testid={`button-edit-teacher-${teacher.id}`}
          >
            <Edit className="h-3 w-3 mr-1" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            data-testid={`button-delete-teacher-${teacher.id}`}
          >
            <Trash2 className="h-3 w-3 mr-1" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}