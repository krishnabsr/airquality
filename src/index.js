const express = require('express');
const routes = require('express').Router();
const airQuality = require('./controllers/airQualityController');

const PORT = 3000;

const app = express();
app.use(routes);

routes.use('/airQuality', airQuality);



app.get('/', (req, res) =>{
    return res.status(200).send("Hello World");
})

app.listen(PORT, (err) => {
    if (err) {
        console.log("server error", err)
    } else {
        console.log("Server started on port " + PORT);
    } 
});