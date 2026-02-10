import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useTasks } from "../hooks/useTasks";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, deleteTask } = useTasks();
  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#ff7a18] via-[#ff5f1f] to-[#ff9a3c] text-slate-900 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl bg-gradient-to-br from-white/95 via-orange-50/80 to-white/90 backdrop-blur border border-white/70 rounded-[28px] shadow-[0_30px_80px_-35px_rgba(255,95,31,0.65)]">
          <div className="p-8 sm:p-10 space-y-8">
            <Header />
            <div className="text-center py-10">
              <p className="text-slate-400 text-lg mb-4">Task not found.</p>
              <Link
                to="/tasks"
                className="rounded-xl bg-slate-900 text-white px-5 py-3 font-semibold shadow-lg hover:-translate-y-0.5 transition-transform"
              >
                Back to All Tasks
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id);
      navigate("/tasks");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff7a18] via-[#ff5f1f] to-[#ff9a3c] text-slate-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-gradient-to-br from-white/95 via-orange-50/80 to-white/90 backdrop-blur border border-white/70 rounded-[28px] shadow-[0_30px_80px_-35px_rgba(255,95,31,0.65)]">
        <div className="p-8 sm:p-10 space-y-8">
          <Header />

          <section className="space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
              Task Details
            </h2>
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase mb-2">
                    Title
                  </h3>
                  <p className="text-slate-800 text-lg font-medium">
                    {task.title}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase mb-2">
                    Description
                  </h3>
                  <p className="text-slate-600 whitespace-pre-wrap">
                    {task.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-400">
                    Created: {formatDate(task.createdAt)}
                  </p>
                  {task.updatedAt && (
                    <p className="text-xs text-slate-400">
                      Last updated: {formatDate(task.updatedAt)}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/tasks/${task.id}/edit`}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600 bg-white hover:bg-slate-50 hover:text-orange-500 transition-colors"
                >
                  Edit Task
                </Link>
                <button
                  onClick={handleDelete}
                  className="rounded-xl bg-red-500 text-white px-4 py-2 shadow hover:-translate-y-0.5 transition-transform"
                >
                  Delete Task
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6">
              <Link
                to="/tasks"
                className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600 bg-white hover:bg-slate-50 hover:text-orange-500 transition-colors inline-flex items-center gap-2"
              >
                ← Back to All Tasks
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
