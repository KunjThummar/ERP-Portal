const { Attendance } = require('../../models/attendanceSchema');

async function fetchAttendanceByDate(req, res) {
    try {
        const rawDate = req.query.date ? new Date(req.query.date) : new Date();
        if (Number.isNaN(rawDate.getTime())) {
            return res.status(400).json({ success: false, message: 'Invalid date parameter' });
        }

        const startOfDay = new Date(Date.UTC(
            rawDate.getUTCFullYear(),
            rawDate.getUTCMonth(),
            rawDate.getUTCDate(),
            0, 0, 0, 0
        ));
        const endOfDay = new Date(Date.UTC(
            rawDate.getUTCFullYear(),
            rawDate.getUTCMonth(),
            rawDate.getUTCDate(),
            23, 59, 59, 999
        ));

        const records = await Attendance.find({
            date: { $gte: startOfDay, $lte: endOfDay }
        }).select('employee status remark date');

        return res.status(200).json({
            success: true,
            date: startOfDay.toISOString().slice(0, 10),
            records
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = { fetchAttendanceByDate };
