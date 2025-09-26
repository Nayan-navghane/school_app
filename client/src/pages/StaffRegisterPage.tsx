import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Filter, Download, Upload } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function StaffRegisterPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedRole, setSelectedRole] = useState("all");

  // todo: remove mock functionality
  const mockStaff = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      employeeId: "EMP001",
      email: "sarah.johnson@school.edu",
      phone: "+1 234 567 8901",
      department: "Science",
      role: "Teacher",
      joinDate: "2018-08-15",
      salary: "$65,000",
      status: "active",
      subjects: ["Physics", "Chemistry"],
      qualification: "Ph.D. Physics"
    },
    {
      id: "2",
      name: "Prof. Michael Chen",
      employeeId: "EMP002", 
      email: "michael.chen@school.edu",
      phone: "+1 234 567 8902",
      department: "Mathematics",
      role: "Head of Department",
      joinDate: "2015-01-10",
      salary: "$75,000",
      status: "active",
      subjects: ["Mathematics", "Statistics"],
      qualification: "M.Sc. Mathematics"
    },
    {
      id: "3",
      name: "Ms. Emily Rodriguez",
      employeeId: "EMP003",
      email: "emily.rodriguez@school.edu",
      phone: "+1 234 567 8903",
      department: "English",
      role: "Teacher",
      joinDate: "2020-02-01",
      salary: "$58,000",
      status: "on_leave",
      subjects: ["English Literature", "Creative Writing"],
      qualification: "M.A. English Literature"
    },
    {
      id: "4",
      name: "Mr. Robert Wilson", 
      employeeId: "EMP004",
      email: "robert.wilson@school.edu",
      phone: "+1 234 567 8904",
      department: "Administration",
      role: "Principal",
      joinDate: "2010-07-01",
      salary: "$95,000",
      status: "active",
      subjects: [],
      qualification: "Ed.D. Educational Leadership"
    },
    {
      id: "5",
      name: "Ms. Lisa Brown",
      employeeId: "EMP005",
      email: "lisa.brown@school.edu",
      phone: "+1 234 567 8905",
      department: "Administration",
      role: "Administrative Assistant",
      joinDate: "2019-03-15",
      salary: "$45,000",
      status: "active",
      subjects: [],
      qualification: "Bachelor's Business Administration"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "on_leave": return "bg-yellow-100 text-yellow-800"; 
      case "inactive": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Principal": return "bg-purple-100 text-purple-800";
      case "Head of Department": return "bg-blue-100 text-blue-800";
      case "Teacher": return "bg-green-100 text-green-800";
      case "Administrative Assistant": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredStaff = mockStaff.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = selectedDepartment === "all" || staff.department === selectedDepartment;
    const matchesRole = selectedRole === "all" || staff.role === selectedRole;
    
    return matchesSearch && matchesDepartment && matchesRole;
  });

  const handleExportRegister = () => {
    console.log('Exporting staff register');
  };

  const handleImportData = () => {
    console.log('Importing staff data');
  };

  const handleViewDetails = (staffId: string) => {
    console.log('Viewing staff details:', staffId);
  };

  const handleEditStaff = (staffId: string) => {
    console.log('Editing staff:', staffId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Staff Register</h1>
          <p className="text-muted-foreground">Manage employee records and information</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleImportData} data-testid="button-import-staff">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" onClick={handleExportRegister} data-testid="button-export-staff">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button data-testid="button-add-staff">
            <Plus className="h-4 w-4 mr-2" />
            Add Staff
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, employee ID, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-staff"
          />
        </div>
        
        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
          <SelectTrigger className="w-48" data-testid="select-filter-department">
            <SelectValue placeholder="All Departments" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="Science">Science</SelectItem>
            <SelectItem value="Mathematics">Mathematics</SelectItem>
            <SelectItem value="English">English</SelectItem>
            <SelectItem value="Administration">Administration</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={selectedRole} onValueChange={setSelectedRole}>
          <SelectTrigger className="w-48" data-testid="select-filter-role">
            <SelectValue placeholder="All Roles" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="Principal">Principal</SelectItem>
            <SelectItem value="Head of Department">Head of Department</SelectItem>
            <SelectItem value="Teacher">Teacher</SelectItem>
            <SelectItem value="Administrative Assistant">Administrative Assistant</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Staff Cards */}
      <div className="space-y-4">
        {filteredStaff.map((staff) => (
          <Card key={staff.id} className="hover-elevate" data-testid={`card-staff-${staff.id}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-lg">
                      {staff.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {staff.name}
                      <Badge className={getStatusColor(staff.status)}>
                        {staff.status.replace('_', ' ')}
                      </Badge>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {staff.employeeId} | {staff.department}
                    </p>
                    <Badge className={getRoleColor(staff.role)}>
                      {staff.role}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-semibold">{staff.salary}</p>
                  <p className="text-sm text-muted-foreground">
                    Joined: {new Date(staff.joinDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Email:</span>
                    <span className="text-sm">{staff.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Phone:</span>
                    <span className="text-sm">{staff.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Qualification:</span>
                    <span className="text-sm">{staff.qualification}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {staff.subjects.length > 0 && (
                    <div>
                      <span className="font-medium">Subjects:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {staff.subjects.map((subject, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button
                  size="sm"
                  onClick={() => handleViewDetails(staff.id)}
                  data-testid={`button-view-staff-${staff.id}`}
                >
                  View Details
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEditStaff(staff.id)}
                  data-testid={`button-edit-staff-${staff.id}`}
                >
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No staff members found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}