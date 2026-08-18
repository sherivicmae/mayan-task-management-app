const express = require("express");

const app = express();

const PORT = 3000;
const tasks = [
    {
        id: 1,
        title: "Study Express",
        description: "Learn REST APIs",
        completed: false
    },
    {
        id: 2,
        title: "Build React UI",
        description: "Create the task interface",
        completed: true
    }
];

app.use(express.json());

app.get("/api/tasks",(req,res)=>{
    res.json(tasks);
})

app.post("/api/tasks",(req,res)=>{
    const {title, description} = req.body;

    if(!title || !title.trim()){
        return res.status(400).json({
            message:"Title is required"
        });
    }

    if (!description || !description.trim()){
        return res.status(400).json({
            message:"Description is required"
        });
    }

    const newTask = {
        id:tasks.length + 1,
        title:title,
        description:description,
        completed:false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
})


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});