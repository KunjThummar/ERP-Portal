const bcrypt = require('bcrypt');
const { Employee } = require('../models/employeeSchema');

/**
 * Creates a default admin account with the given email and password if no admin exists yet.
 */
async function createAdminIfNotExists(email, password, name = 'System Admin') {
    if (!email || !password) {
        return null;
    }

    const existingAdmin = await Employee.findOne({ role: 'admin' });
    if (existingAdmin) {
        return null;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingEmail = await Employee.findOne({ email: normalizedEmail });
    if (existingEmail) {
        return null;
    }

    if (typeof password !== 'string' || password.length < 6) {
        throw new Error('ADMIN_PASSWORD must be at least 6 characters');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Employee.create({
        name: name.trim() || 'System Admin',
        email: normalizedEmail,
        password: hashedPassword,
        role: 'admin',
        isActive: true,
        status: 'active'
    });

    console.log(`Default admin created: ${admin.email}`);
    return admin;
}

module.exports = { createAdminIfNotExists };
