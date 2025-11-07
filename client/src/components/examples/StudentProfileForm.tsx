import StudentProfileForm from '../StudentProfileForm';

export default function StudentProfileFormExample() {
  return (
    <div className="p-4">
      <StudentProfileForm
        onSubmit={(profile) => console.log('Profile submitted:', profile)}
      />
    </div>
  );
}
