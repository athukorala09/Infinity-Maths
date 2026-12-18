import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Search, X, ArrowLeft } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";
import "./AdminManage.css";
import { getCollection, createItem, updateItem, deleteItem } from "../utils/adminStore";

const emptyNote = { title: "", grade: "", teacher: "", description: "" };

function AdminNotesPage({ collection, title, subtitle, gradeOptions }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyNote);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const load = () => setItems(getCollection(collection));
  useEffect(() => { load(); }, [collection]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      [it.title, it.grade, it.teacher, it.description].some((v) => (v || "").toLowerCase().includes(q))
    );
  }, [items, search]);

  const reset = () => { setForm(emptyNote); setEditingId(null); setShowForm(false); setError(""); };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.grade || !form.teacher.trim() || !form.description.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (editingId) updateItem(collection, editingId, form);
    else createItem(collection, form);
    reset();
    load();
  };

  const onEdit = (it) => {
    setForm({ title: it.title || "", grade: it.grade || "", teacher: it.teacher || "", description: it.description || "" });
    setEditingId(it.id);
    setShowForm(true);
    setError("");
  };

  const onDelete = (id) => {
    if (!window.confirm("Delete this note?")) return;
    deleteItem(collection, id);
    if (editingId === id) reset();
    load();
  };

  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">ADMIN MANAGEMENT</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </section>
      <section className="info-content">
        <div className="admin-manage">
          <div style={{ marginBottom: 16 }}>
            <Link to="/admin-dashboard" className="resource-action"><ArrowLeft size={16} /> Back to Dashboard</Link>
          </div>

          <div className="admin-toolbar">
            <div className="admin-search">
              <Search size={18} color="#7b8ba5" />
              <input placeholder="Search notes..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <button className="admin-btn primary" type="button" onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyNote); setError(""); }}>
              <Plus size={16} /> Add Note
            </button>
          </div>

          {showForm && (
            <div className="admin-form-card">
              <h3>{editingId ? "Edit Note" : "Add New Note"}</h3>
              <form onSubmit={onSubmit}>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Title</label>
                    <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Note title" />
                  </div>
                  <div className="admin-field">
                    <label>Grade / Level</label>
                    <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                      <option value="">Select level</option>
                      {gradeOptions.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="admin-field">
                    <label>Teacher / Author</label>
                    <input value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} placeholder="Teacher name" />
                  </div>
                  <div className="admin-field full">
                    <label>Description</label>
                    <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Short description" />
                  </div>
                </div>
                {error && <div className="admin-form-error">{error}</div>}
                <div className="admin-form-actions">
                  <button className="admin-btn primary" type="submit">{editingId ? "Update Note" : "Save Note"}</button>
                  <button className="admin-btn secondary" type="button" onClick={reset}><X size={16} /> Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="admin-count">{filtered.length} record(s)</div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Grade / Level</th>
                  <th>Teacher</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="5" className="admin-empty">No notes found.</td></tr>
                ) : filtered.map((it) => (
                  <tr key={it.id}>
                    <td>{it.title}</td>
                    <td>{it.grade}</td>
                    <td>{it.teacher}</td>
                    <td>{it.description}</td>
                    <td>
                      <div className="admin-actions">
                        <button className="admin-btn secondary small" type="button" onClick={() => onEdit(it)}><Pencil size={14} /> Edit</button>
                        <button className="admin-btn danger small" type="button" onClick={() => onDelete(it.id)}><Trash2 size={14} /> Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AdminNotesPage;
