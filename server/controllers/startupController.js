import Startup from '../models/Startup.js';
import Bookmark from '../models/Bookmark.js';
import Notification from '../models/Notification.js';

// @desc    Get all startups
// @route   GET /api/startups
export const getStartups = async (req, res) => {
  try {
    const { q, industry, stage, sort } = req.query;
    let query = {};

    if (q) {
      query.$or = [
        { startupName: { $regex: q, $options: 'i' } },
        { founderName: { $regex: q, $options: 'i' } },
        { tagline: { $regex: q, $options: 'i' } },
        { industry: { $regex: q, $options: 'i' } },
      ];
    }

    if (industry && industry !== 'All') {
      query.industry = industry;
    }

    if (stage && stage !== 'All') {
      query.stage = stage;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'newest') sortOption = { foundedYear: -1 };
    else if (sort === 'mostViewed') sortOption = { views: -1 };
    else if (sort === 'trending') sortOption = { bookmarksCount: -1 };

    const startups = await Startup.find(query).sort(sortOption);
    res.json(startups);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Get startup by ID
// @route   GET /api/startups/:id
export const getStartupById = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    if (!startup) {
      return res.status(404).json({ message: 'Startup not found.' });
    }
    res.json(startup);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Create a new startup
// @route   POST /api/startups
export const createStartup = async (req, res) => {
  try {
    const data = {
      ...req.body,
      ownerId: req.user._id,
      founderName: req.body.founderName || req.user.name,
      views: 0,
      bookmarksCount: 0,
    };

    const startup = await Startup.create(data);
    res.status(201).json(startup);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Update a startup
// @route   PUT /api/startups/:id
export const updateStartup = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    if (!startup) {
      return res.status(404).json({ message: 'Startup not found.' });
    }

    if (startup.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this startup.' });
    }

    Object.assign(startup, req.body);
    const updated = await startup.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Delete a startup
// @route   DELETE /api/startups/:id
export const deleteStartup = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    if (!startup) {
      return res.status(404).json({ message: 'Startup not found.' });
    }

    if (startup.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this startup.' });
    }

    await Startup.findByIdAndDelete(req.params.id);
    await Bookmark.deleteMany({ startupId: req.params.id });

    res.json({ message: 'Startup removed successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Increment views for a startup
// @route   POST /api/startups/:id/view
export const incrementViews = async (req, res) => {
  try {
    const startup = await Startup.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!startup) {
      return res.status(404).json({ message: 'Startup not found.' });
    }
    res.json({ views: startup.views });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Toggle bookmark
// @route   POST /api/startups/:id/bookmark
export const toggleBookmark = async (req, res) => {
  try {
    const startupId = req.params.id;
    const investorId = req.user._id;

    const startup = await Startup.findById(startupId);
    if (!startup) {
      return res.status(404).json({ message: 'Startup not found.' });
    }

    const existing = await Bookmark.findOne({ investorId, startupId });

    if (existing) {
      await Bookmark.findByIdAndDelete(existing._id);
      startup.bookmarksCount = Math.max(0, (startup.bookmarksCount || 1) - 1);
      await startup.save();
      return res.json({ bookmarked: false, bookmarksCount: startup.bookmarksCount });
    } else {
      await Bookmark.create({ investorId, startupId });
      startup.bookmarksCount = (startup.bookmarksCount || 0) + 1;
      await startup.save();

      // Notify startup owner
      await Notification.create({
        userId: startup.ownerId,
        title: 'Startup bookmarked',
        message: `${req.user.name} bookmarked ${startup.startupName}.`,
      });

      return res.json({ bookmarked: true, bookmarksCount: startup.bookmarksCount });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @desc    Get user bookmarks
// @route   GET /api/startups/bookmarks
export const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ investorId: req.user._id });
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
