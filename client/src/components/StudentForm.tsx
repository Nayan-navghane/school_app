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

interface StudentFormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function StudentForm({ onSubmit, initialData }: StudentFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    grade: initialData?.grade || "",
    class: initialData?.class || "",
    rollNumber: initialData?.rollNumber || "",
    address: initialData?.address || "",
    parentName: initialData?.parentName || "",
    parentPhone: initialData?.parentPhone || "",
    emergencyContact: initialData?.emergencyContact || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Student form submitted:', formData);
    onSubmit(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            required
            data-testid="input-student-name"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="rollNumber">Roll Number *</Label>
          <Input
            id="rollNumber"
            value={formData.rollNumber}
            onChange={(e) => handleInputChange("rollNumber", e.target.value)}
            required
            data-testid="input-student-roll"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            data-testid="input-student-email"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            data-testid="input-student-phone"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="grade">Grade *</Label>
          <Select value={formData.grade} onValueChange={(value) => handleInputChange("grade", value)}>
            <SelectTrigger data-testid="select-student-grade">
              <SelectValue placeholder="Select grade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Grade 1">Grade 1</SelectItem>
              <SelectItem value="Grade 2">Grade 2</SelectItem>
              <SelectItem value="Grade 3">Grade 3</SelectItem>
              <SelectItem value="Grade 4">Grade 4</SelectItem>
              <SelectItem value="Grade 5">Grade 5</SelectItem>
              <SelectItem value="Grade 6">Grade 6</SelectItem>
              <SelectItem value="Grade 7">Grade 7</SelectItem>
              <SelectItem value="Grade 8">Grade 8</SelectItem>
              <SelectItem value="Grade 9">Grade 9</SelectItem>
              <SelectItem value="Grade 10">Grade 10</SelectItem>
              <SelectItem value="Grade 11">Grade 11</SelectItem>
              <SelectItem value="Grade 12">Grade 12</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="class">Section *</Label>
          <Select value={formData.class} onValueChange={(value) => handleInputChange("class", value)}>
            <SelectTrigger data-testid="select-student-section">
              <SelectValue placeholder="Select section" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Section A">Section A</SelectItem>
              <SelectItem value="Section B">Section B</SelectItem>
              <SelectItem value="Section C">Section C</SelectItem>
              <SelectItem value="Section D">Section D</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleInputChange("address", e.target.value)}
          data-testid="input-student-address"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="parentName">Parent/Guardian Name</Label>
          <Input
            id="parentName"
            value={formData.parentName}
            onChange={(e) => handleInputChange("parentName", e.target.value)}
            data-testid="input-parent-name"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="parentPhone">Parent/Guardian Phone</Label>
          <Input
            id="parentPhone"
            value={formData.parentPhone}
            onChange={(e) => handleInputChange("parentPhone", e.target.value)}
            data-testid="input-parent-phone"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="emergencyContact">Emergency Contact</Label>
        <Input
          id="emergencyContact"
          value={formData.emergencyContact}
          onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
          data-testid="input-emergency-contact"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" data-testid="button-submit-student">
          {initialData ? "Update Student" : "Add Student"}
        </Button>
        <Button type="button" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}