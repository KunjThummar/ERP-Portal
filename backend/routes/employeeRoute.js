const express = require('express');

//Middlewares
const { authMiddleware } = require('../middleware/authMiddleware')
const { checkAdmin } = require('../middleware/checkAdmin')

//Controllers
const router = express.Router();


//employee routes

const { addEmployee } = require('../controllers/employee/addEmployee');
const { fetchEmployees } = require('../controllers/employee/fetchEmployees');
const { fetchEmployee } = require('../controllers/employee/fetchEmployee');
const { updateEmployee } = require('../controllers/employee/updateEmployee');
const { deleteEmployee } = require('../controllers/employee/deleteEmployee');
const { addSalary } = require('../controllers/employee/addSalary');
const { fetchSalaryHistory } = require('../controllers/employee/fetchSalaryHistory');
const { fetchAllSalaries } = require('../controllers/employee/fetchAllSalaries');
const { addLeave } = require('../controllers/employee/addLeave');
const { fetchLeave } = require('../controllers/employee/fetchLeave');
const { fetchAllLeaves } = require('../controllers/employee/fetchAllLeaves');
const { updateLeaveStatus } = require('../controllers/employee/updateLeaveStatus');
const { fetchApprovedLeaveCount } = require('../controllers/dashboard/fetchApprovedLeaveCount');
const { fetchPendingLeaveCount } = require('../controllers/dashboard/fetchPendingLeaveCount');
const { fetchRejectedLeaveCount } = require('../controllers/dashboard/fetchRejectedLeaveCount');
const { fetchDepartmentColleagues } = require('../controllers/employee/fetchDepartmentColleagues');

//employee routes
router.post('/addemployee', authMiddleware, checkAdmin, addEmployee);
router.get('/fetchemployees', authMiddleware, checkAdmin, fetchEmployees);
router.get('/my-department', authMiddleware, fetchDepartmentColleagues);
router.get('/fetchemployee/:id', authMiddleware, fetchEmployee);
router.put('/updateemployee/:id', authMiddleware, checkAdmin, updateEmployee);
router.delete('/deleteemployee/:id', authMiddleware, checkAdmin, deleteEmployee);
router.post('/addsalary', authMiddleware, checkAdmin, addSalary);
router.get('/fetchallsalaries', authMiddleware, checkAdmin, fetchAllSalaries);
router.get('/fetchsalaryhistory/:employeeId', authMiddleware, fetchSalaryHistory);


// Leave routes

router.post('/addleave', authMiddleware, addLeave);

// Fetch all leave history for a specific employee 
router.get('/fetchleave/:employeeId', authMiddleware, fetchLeave);
router.get('/fetchleaves', authMiddleware, checkAdmin, fetchAllLeaves);
router.put('/updateleave/:id', authMiddleware, checkAdmin, updateLeaveStatus);

// Leave count routes
router.get('/fetchapprovedleavescount', authMiddleware, checkAdmin, fetchApprovedLeaveCount);
router.get('/fetchpendingleavescount', authMiddleware, checkAdmin, fetchPendingLeaveCount);
router.get('/fetchrejectedleavescount', authMiddleware, checkAdmin, fetchRejectedLeaveCount);

module.exports = router;
