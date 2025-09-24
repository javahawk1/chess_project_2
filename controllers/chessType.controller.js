const { ChessType } = require('../models');
const { handleError, handleSuccess } = require('../helpers/responseHandler');

const addChessType = async (req, res) => {
    try {
        const chessType = await ChessType.create(req.body);
        return handleSuccess(res, 201, 'Chess type successfully added', chessType);
    } catch (err) {
        return handleError(res, 500, 'Error adding chess type', err.message);
    }
};

const getAllChessTypes = async (req, res) => {
    try {
        const types = await ChessType.findAll();
        return handleSuccess(res, 200, 'Chess types retrieved successfully', types);
    } catch (err) {
        return handleError(res, 500, 'Error retrieving chess types', err.message);
    }
};

const getChessTypeById = async (req, res) => {
    try {
        const { id } = req.params;
        const type = await ChessType.findByPk(id);

        if (!type) return handleError(res, 404, 'Chess type not found');

        return handleSuccess(res, 200, 'Chess type retrieved successfully', type);
    } catch (err) {
        return handleError(res, 500, 'Error retrieving chess type', err.message);
    }
};

const updateChessType = async (req, res) => {
    try {
        const { id } = req.params;
        const type = await ChessType.findByPk(id);
        if (!type) return handleError(res, 404, 'Chess type not found');

        await type.update(req.body);

        return handleSuccess(res, 200, 'Chess type updated successfully', type);
    } catch (err) {
        return handleError(res, 500, 'Error updating chess type', err.message);
    }
};

const deleteChessType = async (req, res) => {
    try {
        const { id } = req.params;
        const type = await ChessType.findByPk(id);
        if (!type) return handleError(res, 404, 'Chess type not found');

        await type.destroy();
        return handleSuccess(res, 200, 'Chess type deleted successfully', { deleted: type.category });
    } catch (err) {
        return handleError(res, 500, 'Error deleting chess type', err.message);
    }
};

module.exports = {
    addChessType,
    getAllChessTypes,
    getChessTypeById,
    updateChessType,
    deleteChessType
};
