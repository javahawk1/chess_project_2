const { Admin } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const bcrypt = require("bcrypt");
const { adminValidationSchema, updateAdminValidationSchema } = require("../validation/admin.joi");

const addAdmin = async (req, res) => {
    try {
        const { error, value } = adminValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { full_name, username, email, password, role } = value;


        const admins = await Admin.findAll();

        if (role === "superadmin" && admins.some(a => a.role === "superadmin")) {
            return handleError(res, 400, "Superadmin already exists");
        }

        const existingAdmin = await Admin.findOne({ where: { email } });
        if (existingAdmin) {
            return handleError(res, 400, `Email '${email}' already exists`);
        }

        const existingUsername = await Admin.findOne({ where: { username } });
        if (existingUsername) {
            return handleError(res, 400, `Username '${username}' already exists`);
        }

        const hashedPassword = await bcrypt.hash(password, 10);


        const admin = await Admin.create({ full_name, username, email, password: hashedPassword, role });

        return handleSuccess(res, 201, "Admin successfully added", {
            id: admin.id,
            full_name: admin.name,
            username: admin.username,
            email: admin.email,
            role: admin.role,
            created_at: admin.created_at
        });
    } catch (err) {
        return handleError(res, 500, "Error adding admin", err.message);
    }
};

const getAllAdmins = async (req, res) => {
    try {
        const admins = await Admin.findAll({
            attributes: { exclude: ["password"] }
        });
        return handleSuccess(res, 200, "Admins retrieved successfully", admins);
    } catch (err) {
        return handleError(res, 500, "Error retrieving admins", err.message);
    }
};

const getAdminById = async (req, res) => {
    try {
        const { id } = req.params;
        const admin = await Admin.findByPk(id, {
            attributes: { exclude: ["password"] }
        });

        if (!admin) {
            return handleError(res, 404, "Admin not found");
        }

        return handleSuccess(res, 200, "Admin retrieved successfully", admin);
    } catch (err) {
        return handleError(res, 500, "Error retrieving admin", err.message);
    }
};

const updateAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const admin = await Admin.findByPk(id);

        if (!admin) {
            return handleError(res, 404, "Admin not found");
        }

        const { error, value } = updateAdminValidationSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return handleError(res, 400, error.details.map(d => d.message).join(", "));
        }

        const { email, username, password, role } = value;

        if (role === "superadmin" && admin.role !== "superadmin") {
            return handleError(res, 400, "Can't update role to 'superadmin'");
        }

        if (email && email !== admin.email) {
            const isAdminEmailExists = await Admin.findOne({ where: { email } });
            if (isAdminEmailExists) {
                return handleError(res, 400, `This email: ${email} already exists`);
            }
        }

        if (username && username !== admin.username) {
            const isAdminUsernameExists = await Admin.findOne({ where: { username } });
            if (isAdminUsernameExists) {
                return handleError(res, 400, `This username: ${username} already exists`);
            }
        }

        if (password) {
            value.password = await bcrypt.hash(password, 10);
        }

        await admin.update(value);
        return handleSuccess(res, 200, "Admin updated successfully", {
            id: admin.id,
            full_name: admin.name,
            username: admin.username,
            email: admin.email,
            role: admin.role,
            updated_at: admin.updated_at
        });
    } catch (err) {
        return handleError(res, 500, "Error updating admin", err.message);
    }
};

const deleteAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const admin = await Admin.findByPk(id);

        if (!admin) {
            return handleError(res, 404, "Admin not found");
        }

        await admin.destroy();
        return handleSuccess(res, 200, "Admin deleted successfully", { deleted: admin.email });
    } catch (err) {
        return handleError(res, 500, "Error deleting admin", err.message);
    }
};

module.exports = {
    addAdmin,
    getAllAdmins,
    getAdminById,
    updateAdmin,
    deleteAdmin
};
