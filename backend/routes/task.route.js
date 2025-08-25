
const express = require("express")
const router = express.Router()

const {addTask, getTasks, deleteTask, updateTask} = require("../controllers/task.controller")

router.post("/add", addTask)
router.get("/get", getTasks)
router.post("/delete", deleteTask)
router.post("/update", updateTask)

module.exports = router