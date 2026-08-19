import * as React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  PencilEdit01Icon,
  Delete02Icon,
  TickDouble01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import type { Task } from "@/types/task";
import { formatDate } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export function TaskItem({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const [showConfirm, setShowConfirm] = React.useState(false);

  const handleDelete = () => {
    onDelete(task.id);
    setShowConfirm(false);
  };

  return (
    <Card className={task.completed ? "opacity-75" : ""}>
      <CardHeader>
        <CardTitle className={task.completed ? "line-through" : ""}>
          {task.title}
        </CardTitle>

        <CardAction>
          <Badge variant={task.completed ? "default" : "secondary"}>
            {task.completed ? "Completed" : "Incomplete"}
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-2">
        {task.description && (
          <CardDescription className={task.completed ? "line-through" : ""}>
            {task.description}
          </CardDescription>
        )}
        <span className="text-xs text-muted-foreground">
          Created {formatDate(task.createdAt)}
        </span>
      </CardContent>

      <div className="flex gap-2 px-4 pb-4">
        <Button
          variant={task.completed ? "secondary" : "default"}
          size="sm"
          onClick={() => onToggleComplete(task.id)}
        >
          <HugeiconsIcon
            icon={task.completed ? Cancel01Icon : TickDouble01Icon}
            strokeWidth={2}
          />
          {task.completed ? "Mark Incomplete" : "Mark Complete"}
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={() => onEdit(task)}>
          <HugeiconsIcon icon={PencilEdit01Icon} strokeWidth={2} />
          <span className="sr-only">Edit</span>
        </Button>

        {showConfirm ? (
          <div className="flex gap-1 ml-auto">
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              Confirm
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConfirm(false)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setShowConfirm(true)}
            className="ml-auto"
          >
            <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />
            <span className="sr-only">Delete</span>
          </Button>
        )}
      </div>
    </Card>
  );
}
