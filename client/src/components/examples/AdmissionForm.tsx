import AdmissionForm from '../AdmissionForm';

export default function AdmissionFormExample() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <AdmissionForm onSubmit={(data) => console.log('Admission form submitted:', data)} />
    </div>
  );
}