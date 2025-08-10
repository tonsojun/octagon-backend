const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello world from Express');
});

app.listen(3000, () => {
    console.log('The program is waiting for messages.Server running at http://localhost:3000');
});
