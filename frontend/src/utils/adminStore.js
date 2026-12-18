const KEY = "infinity_maths_admin_data_v1";

const defaultData = {
  olNotes: [
    { id: "ol-1", title: "Algebra Basics", grade: "Grade 10", teacher: "Mr. S. Perera", description: "Introduction to algebraic expressions and equations." },
    { id: "ol-2", title: "Geometry Angles", grade: "Grade 11", teacher: "Ms. N. Fernando", description: "Angles, triangles, and geometry fundamentals." }
  ],
  alNotes: [
    { id: "al-1", title: "Calculus Introduction", grade: "A/L", teacher: "Mr. K. Jayasinghe", description: "Limits, differentiation basics, and worked examples." },
    { id: "al-2", title: "Trigonometry", grade: "A/L", teacher: "Ms. D. Silva", description: "Trigonometric identities and problem solving." }
  ],
  generalNotes: [
    { id: "g-1", title: "Maths Formula Sheet", grade: "All Levels", teacher: "Admin", description: "Common formulas for quick revision." }
  ],
  teachers: [
    { id: "t-1", name: "Mr. S. Perera", subject: "O/L Mathematics", phone: "0771234567", description: "Specializes in building strong foundations." },
    { id: "t-2", name: "Ms. N. Fernando", subject: "Geometry & Trigonometry", phone: "0777654321", description: "Helps students understand visual concepts." }
  ]
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(defaultData));
      return JSON.parse(JSON.stringify(defaultData));
    }
    const parsed = JSON.parse(raw);
    return { ...JSON.parse(JSON.stringify(defaultData)), ...parsed };
  } catch {
    return JSON.parse(JSON.stringify(defaultData));
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function uid(prefix) {
  return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
}

export function getCollection(name) {
  const data = load();
  return Array.isArray(data[name]) ? data[name] : [];
}

export function createItem(name, item) {
  const data = load();
  const list = Array.isArray(data[name]) ? data[name] : [];
  const newItem = { ...item, id: uid(name) };
  data[name] = [newItem, ...list];
  save(data);
  return newItem;
}

export function updateItem(name, id, updates) {
  const data = load();
  const list = Array.isArray(data[name]) ? data[name] : [];
  data[name] = list.map((it) => (it.id === id ? { ...it, ...updates, id } : it));
  save(data);
  return data[name].find((it) => it.id === id) || null;
}

export function deleteItem(name, id) {
  const data = load();
  const list = Array.isArray(data[name]) ? data[name] : [];
  data[name] = list.filter((it) => it.id !== id);
  save(data);
}
