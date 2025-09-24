const router = require("express").Router();

const {
    addTournament,
    getAllTournaments,
    getTournamentById,
    updateTournament,
    deleteTournament
} = require("../controllers/tournament.controller");

router.post("/", addTournament);
router.get("/", getAllTournaments);
router.get("/:id", getTournamentById);
router.put("/:id", updateTournament);
router.delete("/:id", deleteTournament);

module.exports = router;
