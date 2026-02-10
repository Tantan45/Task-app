import { useState } from "react";

export default function TaskForm({
  onSubmit,
  initialData = {},
  isEditing = false,
}) {
  const [title, setTitle] = useState(() => initialData.title || "");
  const [description, setDescription] = useState(
    () => initialData.description || "",
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }
    if (!description.trim()) {
      newErrors.description = "Description is required";
    } else if (description.trim().length < 5) {
      newErrors.description = "Description must be at least 5 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) {
              setErrors({ ...errors, title: null });
            }
          }}
          placeholder="Enter task title"
          className={`flex-1 rounded-2xl border ${
            errors.title ? "border-red-300" : "border-slate-200"
          } bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300`}
        />
        <button
          type="submit"
          className="rounded-2xl bg-slate-900 text-white px-5 py-3 font-semibold shadow-lg shadow-slate-900/20 hover:-translate-y-0.5 transition-transform hover:bg-orange-500"
        >
          {isEditing ? "Update Task" : "Add Task"}
        </button>
      </div>
      {errors.title && (
        <p className="text-red-500 text-sm ml-1">{errors.title}</p>
      )}

      <div className="flex flex-col gap-3">
        <textarea
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) {
              setErrors({ ...errors, description: null });
            }
          }}
          placeholder="Enter task description"
          rows="3"
          className={`flex-1 rounded-2xl border ${
            errors.description ? "border-red-300" : "border-slate-200"
          } bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300 resize-none`}
        />
        {errors.description && (
          <p className="text-red-500 text-sm ml-1">{errors.description}</p>
        )}
      </div>
    </form>
  );
}
