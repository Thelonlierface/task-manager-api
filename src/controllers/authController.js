const bcrypt = require('bcrypt');
const db = require('../config/db.js');
const jwt = require('jsonwebtoken');

async function register(req, res) {
    const { username, password, allow_deletion } = req.body;
    try {
        // 1. hash the password using bcrypt.hash()
        const hashedPassword = await bcrypt.hash(password, 10);
        // 2. insert username and hashed password into users table
        let sql = "insert into users(username, password, allow_deletion) values (?, ?, ?);"
        let [rows] = await db.query(sql, [username, hashedPassword, allow_deletion ?? 0]);
        // 3. respond with 201
        res.status(201).json("Register successful");
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function login(req, res) {
    const { username, password } = req.body;
    try {
        const [rows] = await db.query("select * from users where username = ?", username);
        if(!rows[0] || !await bcrypt.compare(password, rows[0].password)) {
            return res.status(401).json("Incorrect username or password");
        }
        else {
            const jwtSign = jwt.sign({ user_id: rows[0].user_id, allow_deletion: rows[0].allow_deletion }, process.env.JWT_SECRET, { expiresIn: '1h'});
            res.json(jwtSign);
        }
    } 
    catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { register, login }