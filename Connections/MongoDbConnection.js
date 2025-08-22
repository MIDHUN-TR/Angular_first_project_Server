const mongoose = require('mongoose')

mongoose.connect(process.env.DATABASE).then((res) => {
    console.log("MongoDb atlas connected")
}).catch((err) => {
    console.log(err)
})
