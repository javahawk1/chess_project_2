const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); 

const ChessType = sequelize.define('ChessType', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    category: {
        type: DataTypes.ENUM('bullet', 'blitz', 'rapid', 'correspondence'),
        allowNull: false,
    },
    base_time_minutes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isIn: [[1, 2, 3, 5, 10, 15, 30]],
        },
    },
    increment_seconds: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    tableName: 'chess_types',
    timestamps: true,
});

module.exports = ChessType;
