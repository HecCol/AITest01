const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`)
    next()
})

app.use('/api', require('./routes'))

module.exports = app