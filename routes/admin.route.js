const router = require("express").Router()
const authMiddleware = require("../middlewares/authMiddleware")

const {
    addAdmin,
    getAllAdmins,
    getAdminById,
    updateAdmin,
    deleteAdmin,
} = require("../controllers/admin.controller")

const {
    login,
    logout,
    refresh
} = require("../controllers/admin.auth")

router.post("/login", login)
router.post("/logout", logout)
router.post("/refresh", refresh)

router.post("/", addAdmin)
router.get("/", getAllAdmins)
router.get("/:id", authMiddleware(["creator"]), getAdminById)
router.put("/:id", authMiddleware(["creator"]), updateAdmin)
router.delete("/:id", authMiddleware(["creator"]), deleteAdmin)

module.exports = router