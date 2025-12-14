const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Profile Fields
    bio: { type: String, default: '' },
    skills: { type: [String], default: [] }, // Array of strings
    date: { type: Date, default: Date.now }
});

module.exports = User = mongoose.model('user', UserSchema);