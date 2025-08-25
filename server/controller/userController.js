const User = require("../model/users");

const register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;
    if (!name || !email || !password || !address)
      return res.status(401).json({ message: "Missing Details" });

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User Already Registered" });
    }
    // Create new user instance
    const newUser = new User({
      name,
      email,
      password,
      address,
    });

    // Save user to database
    const response = await newUser.save();

    // Send response
    res.status(201).json({
      message: "User Registered Successfully",
      response,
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
    

    // Send response
    res.status(200).json({
      message: "User Login Successfully"
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { register, login };
