import prisma from "../db/prisma.js";

export async function createTask(req, res) {
  try {
    const { title, description } = req.body || {};

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    if (!description || !description.trim()) {
      return res.status(400).json({
        message: "Task description is required",
      });
    }

    // Create task in PostgreSQL
    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description.trim(),
      },
    });

    return res.status(201).json(task);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to create task",
    });
  }
}

export async function getTasks(req, res) {
  try {
    const { search, completed } = req.query;

    const where = {};

    if (search && search.trim()) {
      where.title = {
        contains: search.trim(),
        mode: "insensitive",
      };
    }

    if (completed !== undefined) {
      if (completed !== "true" && completed !== "false") {
        return res.status(400).json({
          message: "Completed filter must be either 'true' or 'false'",
        });
      }

      where.completed = completed === "true";
    }

    const tasks = await prisma.task.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json(tasks);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to retrieve tasks",
    });
  }
}

export async function getTaskById(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const task = await prisma.task.findUnique({
      where: {
        id,
      },
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json(task);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to retrieve task",
    });
  }
}

export async function updateTask(req, res) {
  try {
    const id = Number(req.params.id);
    const { title, description, completed } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const data = {};

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Task title cannot be empty",
        });
      }

      data.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Task description cannot be empty",
        });
      }

      data.description = description.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        return res.status(400).json({
          message: "Completed must be true or false",
        });
      }

      data.completed = completed;
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update",
      });
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data,
    });

    return res.status(200).json(updatedTask);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to update task",
    });
  }
}

export async function deleteTask(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await prisma.task.delete({
      where: { id },
    });

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to delete task",
    });
  }
}
