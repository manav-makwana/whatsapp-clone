import User from "../Model/user.js";

export const login=async (req, res) => {
    const { name, number } = req.body;
    
    if (!name || !number) {
      return res.status(400).json({ message: "Field Not Found" });
    }
    
    const existingUser = await User.findOne({ number });
    
    if (existingUser) {
      return res.json({
        message: "login successful",
        user: existingUser,
      });
    }
    
    const newUser = new User({
      userName: name,
      number: number,
    });
    await newUser.save();

    res.json({
      message: "login successful",
      user: newUser,
    });
  }