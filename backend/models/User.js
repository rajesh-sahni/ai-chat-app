const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  profilePicture: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastLogin: {
    type: Date,
    default: Date.now,
  },
});

// Update lastLogin on save
userSchema.pre("save", function (next) {
  if (this.isModified() && !this.isNew) {
    this.lastLogin = new Date();
  }
  next();
});

module.exports = mongoose.model("User", userSchema);

