const express = require('express');

const PORT = 3000;

const app = express();

app.get('/', (req, res) =>{
    return res.status(200).send("Hello World");
})

app.listen(PORT, () => {
    if (err) {
        console.log("server error", err)
    } else {
        console.log("Server started on port " + PORT);
    } 
});