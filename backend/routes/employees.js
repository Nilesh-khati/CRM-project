import express from 'express';
import Employee from '../models/Employee.js';

const router = express.Router();

// Get all employees
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single employee
router.get('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create employee
router.post('/', async (req, res) => {
  try {
    // Get the highest serNo
    const lastEmployee = await Employee.findOne().sort({ serNo: -1 });
    const serNo = lastEmployee ? lastEmployee.serNo + 1 : 1;

    // Ensure status is properly capitalized if provided
    if (req.body.status) {
      req.body.status = req.body.status.charAt(0).toUpperCase() + req.body.status.slice(1);
      // Handle "On Leave" case
      if (req.body.status.toLowerCase() === 'on leave') {
        req.body.status = 'On Leave';
      }
    }

    // Ensure position and numberOfLeads are numbers
    if (req.body.position !== undefined) {
      req.body.position = parseInt(req.body.position) || 0;
    }
    if (req.body.numberOfLeads !== undefined) {
      req.body.numberOfLeads = parseInt(req.body.numberOfLeads) || 0;
    }

    const employee = new Employee({
      ...req.body,
      serNo
    });
    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update employee
router.put('/:id', async (req, res) => {
  try {
    // Ensure status is properly capitalized if provided
    if (req.body.status) {
      req.body.status = req.body.status.charAt(0).toUpperCase() + req.body.status.slice(1);
      // Handle "On Leave" case
      if (req.body.status.toLowerCase() === 'on leave') {
        req.body.status = 'On Leave';
      }
    }

    // Ensure position and numberOfLeads are numbers
    if (req.body.position !== undefined) {
      req.body.position = parseInt(req.body.position) || 0;
    }
    if (req.body.numberOfLeads !== undefined) {
      req.body.numberOfLeads = parseInt(req.body.numberOfLeads) || 0;
    }
    
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete employee
router.delete('/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get employees count
router.get('/stats/count', async (req, res) => {
  try {
    const count = await Employee.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

