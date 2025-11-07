import StudentProfileForm from "@/components/StudentProfileForm";
import { StudentProfile } from "@shared/schema";

interface ProfileProps {
  onSubmit: (profile: StudentProfile) => void;
}

export default function Profile({ onSubmit }: ProfileProps) {
  return (
    <div className="min-h-screen py-12 px-4 md:px-6">
      <StudentProfileForm onSubmit={onSubmit} />
    </div>
  );
}
