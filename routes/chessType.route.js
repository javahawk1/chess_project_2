const router = require("express").Router();
const authMiddleware = require("../middlewares/authMiddleware");

const {
    addChessType,
    getAllChessTypes,
    getChessTypeById,
    updateChessType,
    deleteChessType
} = require("../controllers/chessType.controller");

router.post("/", addChessType);
router.get("/", getAllChessTypes);
router.get("/:id", getChessTypeById);
router.put("/:id", updateChessType);
router.delete("/:id", deleteChessType);

module.exports = router;
