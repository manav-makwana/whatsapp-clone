import User from "../Model/user.js";
import Group from "../Model/group.js";

export const adduser = async (req, res) => {
  const { userName, number } = req.body;

  if (!userName || !number) {
    return res.status(400).json({ message: "Field Not Found" });
  }

  const existingUser = await User.findOne({ number });

  if (existingUser) {
    return res.json({
      success: false,
      message: "contact is already",
      user: existingUser,
    });
  }

  const newUser = new User({
    userName: userName,
    number: number,
  });
  await newUser.save();

  res.json({
    success: true,
    message: "add contact successfully",
    user: newUser,
  });
};

export const addgroup = async (req, res) => {
  const { groupName, members } = req.body;

  if (!groupName) {
    return res.json({
      success: false,
      message: "GroupName required",
    });
  }

  if (members.length === 0) {
    return res.json({
      success: false,
      message: "at least 1 member join",
    });
  }

  const newGroup = new Group({
    groupName: groupName,
    members: members,
  });

  await newGroup.save();

  res.json({
    success: true,
  });
};

export const deleteuser = async (req, res) => {
  const { id } = req.params;
  await User.findByIdAndDelete(id);
  res.json({
    success: true,
  });
};

export const deletegroup = async (req, res) => {
  const { id } = req.params;
  await Group.findByIdAndDelete(id);
  res.json({
    success: true,
  });
};
