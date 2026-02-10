import { Link } from "react-router-dom";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../hooks/useTasks";

export default function AllTasks() {
  const { tasks, deleteTask } = useTasks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff7a18] via-[#ff5f1f] to-[#ff9a3c] text-slate-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-gradient-to-br from-white/95 via-orange-50/80 to-white/90 backdrop-blur border border-white/70 rounded-[28px] shadow-[0_30px_80px_-35px_rgba(255,95,31,0.65)]">
        <div className="p-8 sm:p-10 space-y-8">
          <Header />

          <section className="space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
              All Tasks ({tasks.length})
            </h2>
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
              {tasks.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-slate-400 mb-4">No tasks yet.</p>
                  <Link
                    to="/"
                    className="rounded-xl bg-orange-500 text-white px-5 py-3 font-semibold shadow-lg hover:-translate-y-0.5 transition-transform"
                  >
                    Create Your First Task
                  </Link>
                </div>
              ) : (
                tasks.map((task) => (
                  <TaskCard key={task.id} task={task} onDelete={deleteTask} />
                ))
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6">
              <Link
                to="/"
                className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600 bg-white hover:bg-slate-50 hover:text-orange-500 transition-colors inline-flex items-center gap-2"
              >
                ← Back to Home
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
