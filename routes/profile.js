const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User'); 

// @route   GET /api/profile/me
// @desc    Get current user's profile data
// @access  Private
router.get('/me', auth, async (req, res) => {
    try {
        const profile = await User.findById(req.user.id).select('-password -date');

        if (!profile) {
            return res.status(404).json({ msg: 'Profile not found' });
        }
        res.json(profile);
    } catch (err) {
        console.error('Error fetching profile:', err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;