import StudentCard from '../StudentCard';

export default function StudentCardExample() {
  const mockStudent = {
    id: "1",
    name: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+1 234 567 8901",
    grade: "Grade 10",
    class: "Section A",
    status: "active" as const,
    rollNumber: "10A001"
  };

  return (
    <StudentCard
      student={mockStudent}
      onEdit={(student) => console.log('Edit', student)}
      onDelete={(id) => console.log('Delete', id)}
    />
  );
}