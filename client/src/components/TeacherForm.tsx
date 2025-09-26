import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

interface TeacherFormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function TeacherForm({ onSubmit, initialData }: TeacherFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    employeeId: initialData?.employeeId || "",
    department: initialData?.department || "",
    subjects: initialData?.subjects || [],
    experience: initialData?.experience || "",
    qualification: initialData?.qualification || "",
    address: initialData?.address || "",
    emergencyContact: initialData?.emergencyContact || "",
  });

  const availableSubjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", 
    "English Literature", "History", "Geography", "Economics",
    "Computer Science", "Physical Education", "Art", "Music"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Teacher form submitted:', formData);
    onSubmit(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubjectChange = (subject: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      subjects: checked
        ? [...prev.subjects, subject]
        : prev.subjects.filter((s: string) => s !== subject)
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            required
            data-testid="input-teacher-name"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="employeeId">Employee ID *</Label>
          <Input
            id="employeeId"
            value={formData.employeeId}
            onChange={(e) => handleInputChange("employeeId", e.target.value)}
            required
            data-testid="input-teacher-employee-id"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            required
            data-testid="input-teacher-email"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            required
            data-testid="input-teacher-phone"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="department">Department *</Label>
          <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
            <SelectTrigger data-testid="select-teacher-department">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Mathematics">Mathematics</SelectItem>
              <SelectItem value="Science">Science</SelectItem>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Social Sciences">Social Sciences</SelectItem>
              <SelectItem value="Physical Education">Physical Education</SelectItem>
              <SelectItem value="Arts">Arts</SelectItem>
              <SelectItem value="Administration">Administration</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="experience">Experience</Label>
          <Input
            id="experience"
            placeholder="e.g., 5 years"
            value={formData.experience}
            onChange={(e) => handleInputChange("experience", e.target.value)}
            data-testid="input-teacher-experience"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Subjects Taught</Label>
        <div className="grid grid-cols-3 gap-2">
          {availableSubjects.map((subject) => (
            <div key={subject} className="flex items-center space-x-2">
              <Checkbox
                id={subject}
                checked={formData.subjects.includes(subject)}
                onCheckedChange={(checked) => handleSubjectChange(subject, checked as boolean)}
                data-testid={`checkbox-subject-${subject.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label htmlFor={subject} className="text-sm">
                {subject}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="qualification">Qualification</Label>
        <Input
          id="qualification"
          placeholder="e.g., M.Sc. Physics, B.Ed."
          value={formData.qualification}
          onChange={(e) => handleInputChange("qualification", e.target.value)}
          data-testid="input-teacher-qualification"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleInputChange("address", e.target.value)}
          data-testid="input-teacher-address"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="emergencyContact">Emergency Contact</Label>
        <Input
          id="emergencyContact"
          value={formData.emergencyContact}
          onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
          data-testid="input-teacher-emergency-contact"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" data-testid="button-submit-teacher">
          {initialData ? "Update Teacher" : "Add Teacher"}
        </Button>
        <Button type="button" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}