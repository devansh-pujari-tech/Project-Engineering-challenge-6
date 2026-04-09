require('dotenv').config()
const express = require('express')
const confessionRoutes = require('./routes/confessionRoutes')

const app = express()
app.use(express.json())

// Use the confession routes
const API_PREFIX = process.env.API_PREFIX || '/api/v1/confessions'
app.use(API_PREFIX, confessionRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, function() {
  console.log(`running on ${PORT}`)
})
