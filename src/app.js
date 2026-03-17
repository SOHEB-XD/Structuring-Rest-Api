const express = require('express')
const taskRoutes = require("./routes/taskManagement.routes")
const onlineShoppingRoutes = require("./routes/onlineShopping.routes")
const app = express()

app.use(express.json());

app.use("/api", taskRoutes)
app.use("/api", onlineShoppingRoutes)

module.exports = app