const db = require('../config/db.js');

async function getAllTasks(req, res) {
    const sql = "SELECT * FROM tasks LIMIT ? OFFSET ?";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    try {
        let offset = (page - 1) * limit;
        const [rows] = await db.query(sql, [limit, offset]);
        res.json(rows);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function getTask(req, res) {
    const sql = "SELECT * FROM tasks where task_id = ?";
    try {
        const [row] = await db.query(sql, req.params.id);
        if(!row[0]) {
            return res.status(404).json("task does not exist");
        }
        res.json(row);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function createTask(req, res) {
    const sql = "INSERT INTO tasks(title, description) VALUES (?, ?)";
    try {
        if(!req.body.title) {
            return res.status(400).json("title is required");
        }
        const [row] = await db.query(sql, [req.body.title, req.body.description ?? null]);
        res.status(201).json(row.insertId);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function updateTask(req, res) {
    const sql = "UPDATE tasks SET title = ?, description = ?, status = ? WHERE task_id = ?";
    try {
        let [rows] = await db.query("SELECT * FROM tasks WHERE task_id = ?", req.params.id);
        if(!rows[0]) {
            return res.status(404).json("task does not exist");
        }
        const [row] = await db.query(sql,
            [req.body.title ?? rows[0].title,
            req.body.description ?? rows[0].description,
            req.body.status ?? rows[0].status,
            req.params.id]);
        res.json("Update successful");
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function deleteTask(req, res) {
    const sql = "DELETE FROM tasks WHERE task_id = ?";
    try {
        const [row] = await db.query(sql, req.params.id);
        if(row.affectedRows === 0) {
            return res.status(404).json("task does not exist");
        }
        res.status(200).json("Task deleted");
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { getAllTasks, getTask, createTask, updateTask, deleteTask };