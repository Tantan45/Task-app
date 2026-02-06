import { useEffect, useState } from "react";
import Header from "./components/Header";

const STORAGE_KEY = "notes-crud";

function loadNotes() {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export default function App() {
  const [notes, setNotes] = useState(loadNotes);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const resetForm = () => {
    setText("");
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;

    setNotes((prev) => {
      if (editingId) {
        return prev.map((note) =>
          note.id === editingId ? { ...note, text: value } : note
        );
      }
      const newNote = {
        id: crypto.randomUUID?.() ?? Date.now().toString(),
        text: value,
      };
      return [newNote, ...prev];
    });

    resetForm();
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setText(note.text);
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (editingId === id) resetForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff7a18] via-[#ff5f1f] to-[#ff9a3c] text-slate-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-gradient-to-br from-white/95 via-orange-50/80 to-white/90 backdrop-blur border border-white/70 rounded-[28px] shadow-[0_30px_80px_-35px_rgba(255,95,31,0.65)]">
        <div className="p-8 sm:p-10 space-y-8">
          <Header />

          <section className="space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
              Create Note
            </h2>
            <form
              onSubmit={handleSubmit}
              className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter a note"
                  className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="rounded-2xl bg-slate-900 text-white px-5 py-3 font-semibold shadow-lg shadow-slate-900/20 hover:-translate-y-0.5 transition-transform"
                  >
                    {editingId ? "Update Note" : "Add Note"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-2xl border border-slate-200 px-4 py-3 text-slate-600 bg-white hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>
          </section>

          <section className="space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
              Notes
            </h2>
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
              {notes.length === 0 ? (
                <p className="text-center text-slate-400 py-6">No notes yet.</p>
              ) : (
                notes.map((note) => (
                  <article
                    key={note.id}
                    className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm"
                  >
                    <p className="text-slate-800 font-medium break-words flex-1 pr-2">
                      {note.text}
                    </p>
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleEdit(note)}
                        className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600 bg-white hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(note.id)}
                        className="rounded-xl bg-slate-900 text-white px-4 py-2 shadow hover:-translate-y-0.5 transition-transform"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
