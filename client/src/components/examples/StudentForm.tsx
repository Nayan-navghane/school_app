import StudentForm from '../StudentForm';

export default function StudentFormExample() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <StudentForm onSubmit={(data) => console.log('Student form submitted:', data)} />
    </div>
  );
}