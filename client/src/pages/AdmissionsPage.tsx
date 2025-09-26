import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Filter, CheckCircle, XCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AdmissionForm from "@/components/AdmissionForm";

export default function AdmissionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // todo: remove mock functionality
  const mockAdmissions = [
    {
      id: "1",
      studentName: "Emma Wilson",
      parentName: "John Wilson",
      phone: "+1 234 567 8901",
      email: "john.wilson@email.com",
      gradeApplied: "Grade 9",
      applicationDate: "2024-01-15",
      status: "pending",
      previousSchool: "Oak Elementary School",
      address: "123 Main St, City"
    },
    {
      id: "2", 
      studentName: "Lucas Brown",
      parentName: "Sarah Brown",
      phone: "+1 234 567 8902",
      email: "sarah.brown@email.com",
      gradeApplied: "Grade 10",
      applicationDate: "2024-01-12",
      status: "approved",
      previousSchool: "Pine Valley Middle School",
      address: "456 Oak Ave, City"
    },
    {
      id: "3",
      studentName: "Sophia Garcia",
      parentName: "Maria Garcia", 
      phone: "+1 234 567 8903",
      email: "maria.garcia@email.com",
      gradeApplied: "Grade 8",
      applicationDate: "2024-01-10",
      status: "rejected",
      previousSchool: "Maple Elementary School",
      address: "789 Pine St, City"
    },
    {
      id: "4",
      studentName: "Oliver Davis",
      parentName: "Robert Davis",
      phone: "+1 234 567 8904", 
      email: "robert.davis@email.com",
      gradeApplied: "Grade 11",
      applicationDate: "2024-01-08",
      status: "pending",
      previousSchool: "Cedar High School",
      address: "321 Elm St, City"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />;
      case "rejected": return <XCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      default: return null;
    }
  };

  const filteredAdmissions = mockAdmissions.filter(admission =>
    admission.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admission.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admission.gradeApplied.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddAdmission = (admissionData: any) => {
    console.log('Adding new admission:', admissionData);
    setIsAddDialogOpen(false);
  };

  const handleApprove = (admissionId: string) => {
    console.log('Approving admission:', admissionId);
  };

  const handleReject = (admissionId: string) => {
    console.log('Rejecting admission:', admissionId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">New Admissions</h1>
          <p className="text-muted-foreground">Manage student admission applications</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-admission">
              <Plus className="h-4 w-4 mr-2" />
              New Application
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>New Admission Application</DialogTitle>
            </DialogHeader>
            <AdmissionForm onSubmit={handleAddAdmission} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search admissions by student name, parent name, or grade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-admissions"
          />
        </div>
        <Button variant="outline" data-testid="button-filter-admissions">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Admissions List */}
      <div className="space-y-4">
        {filteredAdmissions.map((admission) => (
          <Card key={admission.id} className="hover-elevate" data-testid={`card-admission-${admission.id}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  {getStatusIcon(admission.status)}
                  {admission.studentName}
                </CardTitle>
                <Badge className={getStatusColor(admission.status)}>
                  {admission.status}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Parent/Guardian:</span>
                    <span>{admission.parentName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Grade Applied:</span>
                    <span>{admission.gradeApplied}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Application Date:</span>
                    <span>{admission.applicationDate}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Phone:</span>
                    <span>{admission.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Email:</span>
                    <span className="text-sm">{admission.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Previous School:</span>
                    <span className="text-sm">{admission.previousSchool}</span>
                  </div>
                </div>
              </div>
              
              {admission.status === "pending" && (
                <div className="flex gap-2 pt-4">
                  <Button
                    size="sm"
                    onClick={() => handleApprove(admission.id)}
                    data-testid={`button-approve-admission-${admission.id}`}
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReject(admission.id)}
                    data-testid={`button-reject-admission-${admission.id}`}
                  >
                    <XCircle className="h-3 w-3 mr-1" />
                    Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAdmissions.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No admission applications found.</p>
        </div>
      )}
    </div>
  );
}