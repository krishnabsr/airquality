const { default: axios } = require('axios');


function airQualityCallBack(url, callback) {
    axios.get(url).then((res) => {
        callback(null, res.data);;
    }).catch((err) => {
        console.log("error");
        callback(err, null);
    })
}

function airQualityPromise() {
    return new Promise((resolve, reject) => {
        axios.get(url).then((res) => {
            return resolve(res.data)
        }).catch((err) => {
            return reject(err);
        })
    })
}

module.exports = { airQualityCallBack, airQualityPromise };