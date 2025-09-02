const User = require("../model/users");
const { generateToken } = require("../utils/jwt");

const register = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    if (!name || !email || !password || !address)
      return res.status(401).json({ message: "Missing Details" });

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User Already Registered" });
    }

    const validRoles = ["user", "admin"];
    const assignedRole = validRoles.includes(role) ? role : "user";
    // Create new user instance
    const newUser = new User({
      name,
      email,
      password,
      address,
      role: assignedRole,
    });

    // Save user to database
    const response = await newUser.save();

    const payload = {
      id: response._id,
      username: response.name,
      role: response.role,
    };
    const token = generateToken(payload);

    // Set token as secure cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3600000,
    });

    // Send response
    res.status(201).json({
      message: "User Registered Successfully",
      user: response,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and Password are required" });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid Username or Password" });
    }

    const payload = {
      id: user._id,
      username: user.name,
      role: user.role,
    };
    const token = generateToken(payload);
    // Set token as secure cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3600000,
    });

    // Send response
    res.status(200).json({
      message: "User Login Successfully",
      user: user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getUserProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    res.status(200).json({
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.status(200).json({
      message: "Logged Out",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { register, login, getUserProfile, logout };
