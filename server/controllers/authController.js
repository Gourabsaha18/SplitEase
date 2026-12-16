
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { check, validationResult } = require("express-validator");
const cloudinary = require("../cloudinary/cloudinary");
const fs = require("fs");
const path = require("path");

// ================= REGISTER =================

exports.register = [
  check("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),

  check("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),

  check("email")
    .trim()
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail(),

  check("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number")
    .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/)
    .withMessage("Password must contain at least one special character"),

  async (req, res) => {
    // Check validation errors
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    try {
      // These names must match the frontend request
      const { firstName, lastName, email, password } = req.body;

      const normalizedEmail = email.trim().toLowerCase();

      // Check whether user already exists
      const existingUser = await User.findOne({
        email: normalizedEmail
      });

      if (existingUser) {
        return res.status(400).json({
          message: "User already exists"
        });
      }

      // Create new user
      const user = await User.create({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: normalizedEmail,
        password
      });

      // Generate authentication token
      const token = generateToken(user._id);

      return res.status(201).json({
        message: "User Created",
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        token
      });

    } catch (err) {
      console.error("Registration error:", err);

      return res.status(500).json({
        message: "Internal Server Error"
      });
    }
  }
];


// ================= LOGIN =================

exports.login = [
  check("email")
    .trim()
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail(),

  check("password")
    .notEmpty()
    .withMessage("Password is required"),

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    try {
      const { email, password } = req.body;

      const normalizedEmail = email.trim().toLowerCase();

      const user = await User.findOne({
        email: normalizedEmail
      }).select("+password");

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const matchPassword = await user.matchPassword(password);

      if (!matchPassword) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const token = generateToken(user._id);

      return res.status(200).json({
        message: "User Logged In",
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        token
      });

    } catch (err) {
      console.error("Login error:", err);

      return res.status(500).json({
        message: "Internal Server Error"
      });
    }
  }
];


// ================= GET LOGGED-IN USER =================

exports.getMe = async (req, res) => {
  try {
    return res.status(200).json(req.user);

  } catch (err) {
    console.error("Get user error:", err);

    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};


// ================= UPDATE PROFILE =================

exports.updateProfile = [
  check("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),

  check("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    try {
      const { firstName, lastName } = req.body;

      const user = await User.findById(req.user._id);

      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      user.firstName = firstName.trim();
      user.lastName = lastName.trim();

      await user.save();

      return res.status(200).json({
        message: "Profile Updated",
        user: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar
        }
      });

    } catch (err) {
      console.error("Profile update error:", err);

      return res.status(500).json({
        message: "Internal Server Error"
      });
    }
  }
];


// ================= CHANGE PASSWORD =================

exports.changePassword = [
  check("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number")
    .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/)
    .withMessage("Password must contain at least one special character"),

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    try {
      const { currentPassword, newPassword } = req.body;

      const user = await User.findById(req.user._id)
        .select("+password");

      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      const isMatch = await user.matchPassword(currentPassword);

      if (!isMatch) {
        return res.status(400).json({
          message: "Current password is incorrect"
        });
      }

      user.password = newPassword;
      await user.save();

      return res.status(200).json({
        message: "Password updated successfully"
      });

    } catch (err) {
      console.error("Change password error:", err);

      return res.status(500).json({
        message: "Internal Server Error"
      });
    }
  }
];


// ================= UPLOAD AVATAR =================

exports.uploadAvatar = async (req, res) => {
  let filePath;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    filePath = path.resolve(req.file.path);

    const result = await cloudinary.uploader.upload(filePath, {
      folder: "split-ease/avatars",
      transformation: [
        {
          width: 500,
          height: 500,
          crop: "thumb",
          gravity: "face"
        }
      ],
      quality: "auto"
    });

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    user.avatar = result.secure_url || result.url;
    await user.save();

    return res.status(200).json({
      message: "Avatar uploaded",
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar
      }
    });

  } catch (err) {
    console.error("Avatar upload error:", err);

    return res.status(500).json({
      message: "Internal Server Error"
    });

  } finally {
    // Remove temporary uploaded file
    if (filePath && fs.existsSync(filePath)) {
      fs.unlink(filePath, (err) => {
        if (err) {
          console.error("Failed to remove temporary file:", err);
        }
      });
    }
  }
};
