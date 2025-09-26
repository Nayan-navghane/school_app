import TeacherForm from '../TeacherForm';

export default function TeacherFormExample() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <TeacherForm onSubmit={(data) => console.log('Teacher form submitted:', data)} />
    </div>
  );
}