const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  const existingUser =
    await User.findOne({ email });

  if (existingUser) {

    return res.status(400).json({
      message: "User Exists"
    });

  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user = await User.create({

    name,
    email,
    password: hashedPassword

  });

  res.status(201).json(user);

});

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user =
    await User.findOne({ email });

  if (!user) {

    return res.status(400).json({
      message: "Invalid Credentials"
    });

  }

  const match =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!match) {

    return res.status(400).json({
      message: "Invalid Credentials"
    });

  }

  const token = jwt.sign(

    {
      id: user._id,
      role: user.role
    },

    process.env.JWT_SECRET,

    {
      expiresIn: "1d"
    }

  );

  res.json({
    token,
    role: user.role
  });

});

module.exports = router;