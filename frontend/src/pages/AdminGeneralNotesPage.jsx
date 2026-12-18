import AdminNotesPage from "./AdminNotesPage";

export default function AdminGeneralNotesPage() {
  return (
    <AdminNotesPage
      collection="generalNotes"
      title="Manage General Notes"
      subtitle="Add, view, edit, delete, and search general notes independently."
      gradeOptions={["All Levels", "Grade 6-9", "Grade 10", "Grade 11", "A/L"]}
    />
  );
}
