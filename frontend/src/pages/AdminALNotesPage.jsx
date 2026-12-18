import AdminNotesPage from "./AdminNotesPage";

export default function AdminALNotesPage() {
  return (
    <AdminNotesPage
      collection="alNotes"
      title="Manage A/L Notes"
      subtitle="Add, view, edit, delete, and search A/L notes independently."
      gradeOptions={["A/L", "Grade 12", "Grade 13"]}
    />
  );
}
