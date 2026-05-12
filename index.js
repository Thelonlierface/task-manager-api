var env = require('dotenv').config();
const app = require('./src/app.js');
app.listen(process.env.PORT, function () {
    console.log(`server running on port ${process.env.PORT}`);
});

