import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Search, X, ArrowLeft } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";
import "./AdminManage.css";
import { getCollection, createItem, updateItem, deleteItem } from "../utils/adminStore";

const emptyTeacher = { name: "", subject: "", phone: "", description: "" };

function AdminTeachersPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyTeacher);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const load = () => setItems(getCollection("teachers"));
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      [it.name, it.subject, it.phone, it.description].some((v) => (v || "").toLowerCase().includes(q))
    );
  }, [items, search]);

  const reset = () => { setForm(emptyTeacher); setEditingId(null); setShowForm(false); setError(""); };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.subject.trim() || !form.phone.trim() || !form.description.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (editingId) updateItem("teachers", editingId, form);
    else createItem("teachers", form);
    reset();
    load();
  };

  const onEdit = (it) => {
    setForm({ name: it.name || "", subject: it.subject || "", phone: it.phone || "", description: it.description || "" });
    setEditingId(it.id);
    setShowForm(true);
    setError("");
  };

  const onDelete = (id) => {
    if (!window.confirm("Delete this teacher?")) return;
    deleteItem("teachers", id);
    if (editingId === id) reset();
    load();
  };

  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">ADMIN MANAGEMENT</span>
          <h1>Manage Teachers</h1>
          <p>Add, view, edit, delete, and search teacher records.</p>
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
              <input placeholder="Search teachers..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <button className="admin-btn primary" type="button" onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyTeacher); setError(""); }}>
              <Plus size={16} /> Add Teacher
            </button>
          </div>

          {showForm && (
            <div className="admin-form-card">
              <h3>{editingId ? "Edit Teacher" : "Add New Teacher"}</h3>
              <form onSubmit={onSubmit}>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Name</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Teacher name" />
                  </div>
                  <div className="admin-field">
                    <label>Subject</label>
                    <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject" />
                  </div>
                  <div className="admin-field">
                    <label>Phone</label>
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" />
                  </div>
                  <div className="admin-field full">
                    <label>Description</label>
                    <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Short description" />
                  </div>
                </div>
                {error && <div className="admin-form-error">{error}</div>}
                <div className="admin-form-actions">
                  <button className="admin-btn primary" type="submit">{editingId ? "Update Teacher" : "Save Teacher"}</button>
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
                  <th>Name</th>
                  <th>Subject</th>
                  <th>Phone</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="5" className="admin-empty">No teachers found.</td></tr>
                ) : filtered.map((it) => (
                  <tr key={it.id}>
                    <td>{it.name}</td>
                    <td>{it.subject}</td>
                    <td>{it.phone}</td>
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

export default AdminTeachersPage;
