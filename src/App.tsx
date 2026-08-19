import { useState, useMemo, useCallback, useEffect } from "react";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { SearchBar } from "@/components/SearchBar";
import { FilterTabs, type FilterType } from "@/components/FilterTabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Task } from "@/types/task";
import { taskApi } from "@/services/api";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon } from "@hugeicons/core-free-icons";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    taskApi.getTasks().then(setTasks).catch(console.error);
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "completed" && task.completed) ||
        (filter === "incomplete" && !task.completed);
      return matchesSearch && matchesFilter;
    });
  }, [tasks, searchQuery, filter]);

  const handleAddTask = useCallback(
    async (data: { title: string; description: string }) => {
      try {
        const newTask = await taskApi.createTask(data);
        setTasks((prev) => [newTask, ...prev]);
      } catch (err) {
        console.error("Error creating task:", err);
      }
    },
    [],
  );

  const handleEditTask = useCallback(
    async (data: { title: string; description: string }) => {
      if (!editingTask) return;
      try {
        const updated = await taskApi.updateTask(editingTask.id, data);
        setTasks((prev) =>
          prev.map((t) => (t.id === editingTask.id ? updated : t)),
        );
        setEditingTask(null);
      } catch (err) {
        console.error("Error updating task:", err);
      }
    },
    [editingTask],
  );

  const handleToggleComplete = useCallback(
    async (id: number) => {
      const target = tasks.find((t) => t.id === id);
      if (!target) return;
      try {
        const updated = await taskApi.updateTask(id, {
          completed: !target.completed,
        });
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      } catch (err) {
        console.error("Error toggling task status:", err);
      }
    },
    [tasks],
  );

  const handleDelete = useCallback(async (id: number) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  }, []);

  const handleOpenEdit = useCallback((task: Task) => {
    setEditingTask(task);
    setFormOpen(true);
  }, []);

  const handleFormOpenChange = useCallback((open: boolean) => {
    setFormOpen(open);
    if (!open) setEditingTask(null);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Task Manager</h1>
            <Button onClick={() => setFormOpen(true)}>
              <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
              Add Task
            </Button>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:w-72">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <FilterTabs value={filter} onChange={setFilter} />
          </div>

          <Separator />

          <TaskList
            tasks={filteredTasks}
            onToggleComplete={handleToggleComplete}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />

          <TaskForm
            open={formOpen}
            onOpenChange={handleFormOpenChange}
            onSubmit={editingTask ? handleEditTask : handleAddTask}
            task={editingTask}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
