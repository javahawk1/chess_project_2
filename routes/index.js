const router = require("express").Router()

const adminRouter = require("./admin.route")
const chessTypeRouter = require("./chessType.route")
const tournamentRouter = require("./tournament.route")

router.use("/admin", adminRouter)
router.use("/chessType", chessTypeRouter)
router.use("/tournament", tournamentRouter)

module.exports = router 