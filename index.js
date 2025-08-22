require('dotenv').config()

const express = require('express')
const cors = require('cors')
require('./Connections/MongoDbConnection')
const routes = require('./Routes/routes')
const server = express()

server.use(cors())
server.use(express.json())
server.use(routes)


const PORT = 3000 || process.env.PORT


server.listen(PORT, () => {
    console.log("Server Running at:", PORT)
})