const express = require('express');
const db = require('./db');
const app = express();
app.get('/', (req, res) => {
    res.send('Welcome to our app!');
});
app.get("/users",(req,res)=>{
    db.execute('SELECT * FROM users', (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Internal Server Error');
            return;
        }
        res.json(results);
    })
})
app.listen(3000, () => {
    console.log('app is running on port 3000');
});
