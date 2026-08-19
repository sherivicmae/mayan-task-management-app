const prisma = require("../db/prisma");

async function createTask(req, res) {
    try {
        const { title, description } = req.body;

        // Validation
        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        if (!description || !description.trim()) {
            return res.status(400).json({
                message: "Task description is required"
            });
        }

        // Create task in PostgreSQL
        const task = await prisma.task.create({
            data: {
                title: title.trim(),
                description: description.trim()
            }
        });

        return res.status(201).json(task);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to create task"
        });
    }
}

async function getTasks(req, res) {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json(tasks);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to retrieve tasks"
        });
    }
}

module.exports = {
    createTask,
    getTasks
};