const airQuality = require("express").Router();

const { airQualityCallBack, airQualityPromise } = require("../helpers/airQuality");

let url = "https://api.openaq.org/v3/latest";

airQuality.get('/callback', (req, res) => {
    airQualityCallBack(url, (err, resp) => {
        if (err) {
            return res.status(500).send("Error occurred");
        } else {
            return res.status(200).send(resp);
        }
    })
})

airQuality.get('/promise', (req, res) => {
    airQualityPromise(url).then(res => {
        return res.status(200).send(resp);
    }).catch((err) => {
        return res.status(500).send("Error occurred");
    })
})

airQuality.get('/promiseHeaven', (req ,res) => {
    let totalData = [];
    airQualityPromise("https://api.openaq.org/v3/latest?page=1").then((res)=>{
       airQualityPromise("https://api.openaq.org/v3/latest?page=2").then((res2)=>{
        totalData.push(res);
        totalData.push(res2);
        return res.status(200).send(totalData);
       }).catch((err2)=>{
        return res.status(500).send("Error occurred in second call");
       }).catch((err)=>{
        return res.status(500).send("Error occurred in first call");
       })
    })
})


module.exports = airQuality;
