import TeacherCard from '../TeacherCard';

export default function TeacherCardExample() {
  const mockTeacher = {
    id: "1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@school.edu",
    phone: "+1 234 567 8901",
    subjects: ["Physics", "Chemistry"],
    department: "Science",
    employeeId: "EMP001",
    status: "active" as const,
    experience: "8 years"
  };

  return (
    <TeacherCard
      teacher={mockTeacher}
      onEdit={(teacher) => console.log('Edit', teacher)}
      onDelete={(id) => console.log('Delete', id)}
    />
  );
}