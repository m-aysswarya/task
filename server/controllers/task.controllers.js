import Task from "../models/Tasks.model.js";

export const createTask = async (req, res) => {
    const { title, description, emoji, status } = req.body;

    if (!title) { return res.status(400).json({ message: "Task title is required" }); }

    try {
        const task = await Task.create({
            title,
            description,
            emoji: emoji || "📌",
            status: status || "todo",
            user: req.user._id
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({
            message: "Error creating task",
            error: error.message
        });
    }
};

export const getTasks = async (req, res) => {
    const { search } = req.query;

    try {
        const query = { user: req.user._id };

        if (search) {
            query.title = { $regex: search, $options: "i" };
        }

        const tasks = await Task.find(query).sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching tasks",
            error: error.message
        });
    }
};

export const updateTask = async (req, res) => {
    const { id } = req.params;

    try {
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        // ownership check
        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.emoji = req.body.emoji || task.emoji;
        task.status = req.body.status || task.status;

        const updatedTask = await task.save();

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({
            message: "Error updating task",
            error: error.message
        });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        await task.deleteOne();

        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting task",
            error: error.message
        });
    }
};
