
const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    text: {
        type: String,
        required: true
    },
    done: {
        type: Boolean,
        required: true
    }
})

const Task = mongoose.model("task", taskSchema)

module.exports = Task   