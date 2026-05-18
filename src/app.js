const express = require('express');
const app = express();
const taskRouter = require('./routes/tasks.js');
const authRouter = require('./routes/auth.js');
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(taskRouter);
app.use(authRouter);
module.exports = app;