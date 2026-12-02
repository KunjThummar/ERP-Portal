const { Employee } = require('../../models/employeeSchema');

async function fetchDepartmentColleagues(req, res) {
    try {
        const currentUser = await Employee.findById(req.user.id).select('department');
        if (!currentUser) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }

        if (!currentUser.department) {
            return res.status(200).json({ success: true, colleagues: [] });
        }

        const colleagues = await Employee.find({
            department: currentUser.department,
            _id: { $ne: req.user.id },
            isActive: true
        })
            .select('name employeeCode designation email contactNumber profileImage department')
            .populate('department', 'name');

        return res.status(200).json({
            success: true,
            colleagues
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = { fetchDepartmentColleagues };
