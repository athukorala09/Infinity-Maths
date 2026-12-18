import AdminNotesPage from "./AdminNotesPage";

export default function AdminOLNotesPage() {
  return (
    <AdminNotesPage
      collection="olNotes"
      title="Manage O/L Notes"
      subtitle="Add, view, edit, delete, and search O/L notes independently."
      gradeOptions={["Grade 10", "Grade 11"]}
    />
  );
}
