import { useState, useMemo, useCallback } from "react";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { SearchBar } from "@/components/SearchBar";
import { FilterTabs, type FilterType } from "@/components/FilterTabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { mockTasks } from "@/lib/mock-data";
import type { Task } from "@/types/task";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon } from "@hugeicons/core-free-icons";

function App() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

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
    (data: { title: string; description: string }) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: data.title,
        description: data.description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [],
  );

  const handleEditTask = useCallback(
    (data: { title: string; description: string }) => {
      if (!editingTask) return;
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? { ...task, title: data.title, description: data.description }
            : task,
        ),
      );
      setEditingTask(null);
    },
    [editingTask],
  );

  const handleToggleComplete = useCallback((id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const handleDelete = useCallback((id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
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
