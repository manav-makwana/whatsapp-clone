import User from "../Model/user.js";
import Group from "../Model/group.js";

export const alluser = async (req, res) => {
  const { search } = req.query;
  let filter = {};
  if (search) {
    filter.userName = {
      $regex: search,
      $options: "i",
    };
  }

  const alluser = await User.find(filter);
  res.json(alluser);
};

export const getuserinfo = async (req, res) => {
  const { id } = req.params;
  const userinfo = await User.findById(id);

  if (userinfo) {
    return res.json({
      userinfo: userinfo,
      group: false,
    });
  }

  const groupinfo = await Group.findById(id).populate("members");

  if (groupinfo) {
    return res.json({
      groupinfo: groupinfo,
      group: true,
    });
  }
};

export const allgroup = async (req, res) => {
  const { search } = req.query;
  let filter = {};
  if (search) {
    filter.$or = [{ groupName: { $regex: search, $options: "i" } }];
  }
  const allgroup = await Group.find(filter);
  res.json(allgroup);
};

export const editUserInfo = async (req, res) => {
  const { id } = req.params;
  const editUserInfo = await User.findById(id);

  if (editUserInfo) {
    res.json({
      success: true,
      user: editUserInfo,
    });
  }
};
