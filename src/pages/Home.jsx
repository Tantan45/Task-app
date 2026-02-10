import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import TaskForm from "../components/TaskForm";
import { useTasks } from "../hooks/useTasks";

export default function Home() {
  const navigate = useNavigate();
  const { addTask } = useTasks();

  const handleAddTask = (taskData) => {
    const newTask = addTask(taskData);
    navigate(`/tasks/${newTask.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff7a18] via-[#ff5f1f] to-[#ff9a3c] text-slate-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-gradient-to-br from-white/95 via-orange-50/80 to-white/90 backdrop-blur border border-white/70 rounded-[28px] shadow-[0_30px_80px_-35px_rgba(255,95,31,0.65)]">
        <div className="p-8 sm:p-10 space-y-8">
          <Header />

          <section className="space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
              Create New Task
            </h2>
            <TaskForm onSubmit={handleAddTask} />
          </section>

          <section className="space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-slate-500 uppercase">
              Quick Actions
            </h2>
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap gap-3">
                <a
                  href="/tasks"
                  className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600 bg-white hover:bg-slate-50 hover:text-orange-500 transition-colors"
                >
                  View All Tasks →
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
