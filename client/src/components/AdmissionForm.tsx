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

interface AdmissionFormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function AdmissionForm({ onSubmit, initialData }: AdmissionFormProps) {
  const [formData, setFormData] = useState({
    studentName: initialData?.studentName || "",
    studentAge: initialData?.studentAge || "",
    gradeApplied: initialData?.gradeApplied || "",
    parentName: initialData?.parentName || "",
    parentEmail: initialData?.parentEmail || "",
    parentPhone: initialData?.parentPhone || "",
    address: initialData?.address || "",
    previousSchool: initialData?.previousSchool || "",
    reasonForAdmission: initialData?.reasonForAdmission || "",
    emergencyContact: initialData?.emergencyContact || "",
    medicalConditions: initialData?.medicalConditions || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Admission form submitted:', formData);
    onSubmit(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="studentName">Student Full Name *</Label>
          <Input
            id="studentName"
            value={formData.studentName}
            onChange={(e) => handleInputChange("studentName", e.target.value)}
            required
            data-testid="input-admission-student-name"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="studentAge">Student Age *</Label>
          <Input
            id="studentAge"
            type="number"
            value={formData.studentAge}
            onChange={(e) => handleInputChange("studentAge", e.target.value)}
            required
            data-testid="input-admission-student-age"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="gradeApplied">Grade Applied For *</Label>
        <Select value={formData.gradeApplied} onValueChange={(value) => handleInputChange("gradeApplied", value)}>
          <SelectTrigger data-testid="select-admission-grade">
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

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="parentName">Parent/Guardian Name *</Label>
          <Input
            id="parentName"
            value={formData.parentName}
            onChange={(e) => handleInputChange("parentName", e.target.value)}
            required
            data-testid="input-admission-parent-name"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="parentPhone">Parent/Guardian Phone *</Label>
          <Input
            id="parentPhone"
            value={formData.parentPhone}
            onChange={(e) => handleInputChange("parentPhone", e.target.value)}
            required
            data-testid="input-admission-parent-phone"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="parentEmail">Parent/Guardian Email *</Label>
        <Input
          id="parentEmail"
          type="email"
          value={formData.parentEmail}
          onChange={(e) => handleInputChange("parentEmail", e.target.value)}
          required
          data-testid="input-admission-parent-email"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Home Address *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleInputChange("address", e.target.value)}
          required
          data-testid="input-admission-address"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="previousSchool">Previous School</Label>
        <Input
          id="previousSchool"
          value={formData.previousSchool}
          onChange={(e) => handleInputChange("previousSchool", e.target.value)}
          data-testid="input-admission-previous-school"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reasonForAdmission">Reason for Admission</Label>
        <Textarea
          id="reasonForAdmission"
          placeholder="Why do you want to enroll your child in our school?"
          value={formData.reasonForAdmission}
          onChange={(e) => handleInputChange("reasonForAdmission", e.target.value)}
          data-testid="input-admission-reason"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="emergencyContact">Emergency Contact</Label>
        <Input
          id="emergencyContact"
          placeholder="Name and phone number"
          value={formData.emergencyContact}
          onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
          data-testid="input-admission-emergency-contact"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="medicalConditions">Medical Conditions/Allergies</Label>
        <Textarea
          id="medicalConditions"
          placeholder="Any medical conditions or allergies we should be aware of"
          value={formData.medicalConditions}
          onChange={(e) => handleInputChange("medicalConditions", e.target.value)}
          data-testid="input-admission-medical-conditions"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" data-testid="button-submit-admission">
          Submit Application
        </Button>
        <Button type="button" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}