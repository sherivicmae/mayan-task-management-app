const express = require("express");
const router = express.Router();

const { createTask,getTasks } = require("../controllers/taskController");

router.post("/", createTask);
router.get("/", createTask);


module.exports = router;