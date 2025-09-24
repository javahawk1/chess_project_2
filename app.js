const express = require("express")
const cors = require("cors")
const config = require("config")
const sequelize = require("./config/db")
const cookieParser = require("cookie-parser");

const app = express()

app.use(express.json())
app.use(cookieParser());
app.use(cors())

const mainRouter = require("./routes")
const errorHandling = require("./middlewares/error/error.handling")

app.get("/", (req, res) => {
  res.send({"message": "server ishlayapti"})
})

app.use("/api", mainRouter)

app.use(errorHandling)

const PORT = config.get("port") || 3001

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    app.listen(PORT, () => {
      console.log("server started")
    })
  } catch (err) {
    console.log(err)
  }
}

start()
