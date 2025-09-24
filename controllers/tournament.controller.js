const { Tournament } = require('../models');
const { handleError, handleSuccess } = require('../helpers/responseHandler');

const addTournament = async (req, res) => {
    try {
        const tournament = await Tournament.create(req.body);
        return handleSuccess(res, 201, 'Tournament successfully added', tournament);
    } catch (err) {
        return handleError(res, 500, 'Error adding tournament', err.message);
    }
};

const getAllTournaments = async (req, res) => {
    try {
        const tournaments = await Tournament.findAll();
        return handleSuccess(res, 200, 'Tournaments retrieved successfully', tournaments);
    } catch (err) {
        return handleError(res, 500, 'Error retrieving tournaments', err.message);
    }
};

const getTournamentById = async (req, res) => {
    try {
        const { id } = req.params;
        const tournament = await Tournament.findByPk(id);

        if (!tournament) return handleError(res, 404, 'Tournament not found');

        return handleSuccess(res, 200, 'Tournament retrieved successfully', tournament);
    } catch (err) {
        return handleError(res, 500, 'Error retrieving tournament', err.message);
    }
};

const updateTournament = async (req, res) => {
    try {
        const { id } = req.params;
        const tournament = await Tournament.findByPk(id);
        if (!tournament) return handleError(res, 404, 'Tournament not found');

        await tournament.update(req.body);

        return handleSuccess(res, 200, 'Tournament updated successfully', tournament);
    } catch (err) {
        return handleError(res, 500, 'Error updating tournament', err.message);
    }
};

const deleteTournament = async (req, res) => {
    try {
        const { id } = req.params;
        const tournament = await Tournament.findByPk(id);
        if (!tournament) return handleError(res, 404, 'Tournament not found');

        await tournament.destroy();
        return handleSuccess(res, 200, 'Tournament deleted successfully', { deleted: tournament.name });
    } catch (err) {
        return handleError(res, 500, 'Error deleting tournament', err.message);
    }
};

module.exports = {
    addTournament,
    getAllTournaments,
    getTournamentById,
    updateTournament,
    deleteTournament
};
