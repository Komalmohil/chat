import UserProfile from "../model/UserProfile.js";
import Avatar from "../model/Avatar.js";


export const getAvatars = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const avatars = await Avatar.find(filter);
    res.json(avatars);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch avatars" });
  }
};

export const saveProfile = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const { about, preferences, avatarId } = req.body;

    if (!about || !preferences || !avatarId) {
      return res.status(400).json({ message: "All profile fields are required" });
    }

    let profile = await UserProfile.findOne({ userId });
    if (profile) {
      profile.about = about;
      profile.preferences = preferences;
      profile.avatarId = avatarId;
    } else {
      profile = new UserProfile({ userId, about, preferences, avatarId });
    }

    await profile.save();
    res.json({ message: "Profile saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
