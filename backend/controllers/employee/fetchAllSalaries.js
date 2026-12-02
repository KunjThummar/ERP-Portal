const { Salary } = require('../../models/salarySchema');

async function fetchAllSalaries(req, res) {
    try {
        const salaries = await Salary.find()
            .sort({ payDate: -1, createdAt: -1 })
            .populate({
                path: 'employee',
                select: 'name employeeCode designation department',
                populate: {
                    path: 'department',
                    select: 'name'
                }
            });

        return res.status(200).json({
            success: true,
            message: 'All salary history fetched successfully',
            salaries
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = { fetchAllSalaries };
