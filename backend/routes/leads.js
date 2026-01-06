import express from 'express';
import Lead from '../models/Lead.js';

const router = express.Router();

// Get all leads
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single lead
router.get('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create lead
router.post('/', async (req, res) => {
  try {
    // Get the highest serNo
    const lastLead = await Lead.findOne().sort({ serNo: -1 });
    const serNo = lastLead ? lastLead.serNo + 1 : 1;

    // Normalize status to match enum values
    if (req.body.status) {
      const statusMap = {
        'contacted': 'Contacted',
        'not contacted': 'Not Contacted',
        'notcontacted': 'Not Contacted',
        'follow up': 'Follow up',
        'followup': 'Follow up',
        'converted': 'Converted',
        'lost': 'Lost'
      };
      const normalizedStatus = statusMap[req.body.status.toLowerCase()] || req.body.status;
      req.body.status = normalizedStatus;
    }

    const lead = new Lead({
      ...req.body,
      serNo
    });
    await lead.save();
    res.status(201).json(lead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update lead
router.put('/:id', async (req, res) => {
  try {
    // Normalize status to match enum values
    if (req.body.status) {
      const statusMap = {
        'contacted': 'Contacted',
        'not contacted': 'Not Contacted',
        'notcontacted': 'Not Contacted',
        'follow up': 'Follow up',
        'followup': 'Follow up',
        'converted': 'Converted',
        'lost': 'Lost'
      };
      const normalizedStatus = statusMap[req.body.status.toLowerCase()] || req.body.status;
      req.body.status = normalizedStatus;
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json(lead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete lead
router.delete('/:id', async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get leads count
router.get('/stats/count', async (req, res) => {
  try {
    const count = await Lead.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

