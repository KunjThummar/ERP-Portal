const { Employee } = require('../../models/employeeSchema');
const { Department } = require('../../models/departmentSchema');
const bcrypt = require('bcrypt');

async function addEmployee(req, res) {
    try {
        const {
            name,
            email,
            password,
            departmentId,
            employeeCode,
            designation,
            dateOfJoining,
            contactNumber,
            address,
            profileImage
        } = req.body;

        if (!name || !email || !password || !departmentId) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, password and department are required'
            });
        }

        if (typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await Employee.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }

        const department = await Department.findById(departmentId);
        if (!department) {
            return res.status(404).json({
                success: false,
                message: 'Department not found'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newEmployee = new Employee({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: 'employee',
            department: department._id,
            employeeCode,
            designation,
            dateOfJoining,
            contactNumber,
            address,
            profileImage
        });

        await newEmployee.save();

        const employeeProfile = await Employee.findById(newEmployee._id)
            .select('-password')
            .populate('department', 'name');

        return res.status(201).json({
            success: true,
            message: 'Employee added successfully',
            employee: employeeProfile
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = { addEmployee };