const Task = require("../models/task.model");
const jwt = require("jsonwebtoken");

const addTask = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ user: null, msg: "No token provided" });
    }

    const tokenData = jwt.verify(token, process.env.TOKEN_SECRET);

    const task = await Task.create({
      userId: tokenData.id,
      text: req.body.text,
      done: false,
    });

    res.status(201).json({ msg: "Task created", task });
  } catch (error) {
    console.error("Add task error:", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
};

const getTasks = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ user: null, msg: "No token provided" });
    }

    const tokenData = jwt.verify(token, process.env.TOKEN_SECRET);
    const tasks = await Task.find({ userId: tokenData.id });

    res.json({ tasks });
  } catch (error) {
    console.error("Get tasks error:", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { taskId } = req.body;
    if (!taskId) return res.status(400).json({ msg: "Task ID is required" });

    await Task.findByIdAndDelete(taskId);
    res.json({ msg: "Task deleted" });
  } catch (error) {
    console.error("Delete task error:", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { taskId } = req.body;
    if (!taskId) return res.status(400).json({ msg: "Task ID is required" });

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ msg: "Task not found" });

    task.done = !task.done;
    await task.save();

    res.json({ msg: "Task updated", task });
  } catch (error) {
    console.error("Update task error:", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
};

module.exports = { addTask, getTasks, deleteTask, updateTask };
