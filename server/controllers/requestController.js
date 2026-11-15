import Request from '../models/Request.js';
import Startup from '../models/Startup.js';
import Notification from '../models/Notification.js';

// @desc    Get user requests (sent or received)
// @route   GET /api/requests
export const getRequests = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'entrepreneur') {
      query.ownerId = req.user._id;
    } else {
      query.investorId = req.user._id;
    }

    const requests = await Request.find(query).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Send interest request
// @route   POST /api/requests
export const createRequest = async (req, res) => {
  try {
    const { startupId, message } = req.body;

    const startup = await Startup.findById(startupId);
    if (!startup) {
      return res.status(404).json({ message: 'Startup not found.' });
    }

    const request = await Request.create({
      investorId: req.user._id,
      startupId,
      ownerId: startup.ownerId,
      investorName: req.user.name,
      investorCompany: req.user.company || '',
      investmentRange: req.user.investmentRange || '',
      message: message || '',
      status: 'Pending',
    });

    // Notify startup founder
    await Notification.create({
      userId: startup.ownerId,
      title: 'Investor showed interest',
      message: `${req.user.name} is interested in ${startup.startupName}.`,
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Respond to an interest request
// @route   PATCH /api/requests/:id
export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found.' });
    }

    if (request.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to respond to this request.' });
    }

    request.status = status;
    const updated = await request.save();

    // Notify investor
    await Notification.create({
      userId: request.investorId,
      title: `Request ${status.toLowerCase()}`,
      message: `Your request was ${status.toLowerCase()}.`,
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
