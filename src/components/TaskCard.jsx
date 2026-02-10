import { Link } from "react-router-dom";

export default function TaskCard({ task, onDelete, showActions = true }) {
  return (
    <article className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm">
      <Link
        to={`/tasks/${task.id}`}
        className="text-slate-800 font-medium break-words flex-1 pr-2 hover:text-orange-500 transition-colors"
      >
        {task.title}
      </Link>
      {showActions && (
        <div className="flex gap-2 justify-end">
          <Link
            to={`/tasks/${task.id}/edit`}
            className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600 bg-white hover:bg-slate-50 hover:text-orange-500 transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(task.id)}
            className="rounded-xl bg-slate-900 text-white px-4 py-2 shadow hover:-translate-y-0.5 transition-transform hover:bg-orange-500"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
