import User from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import OTP from '../models/Otp.js';
import Court from "../models/Court.js";
import CourtDetails from "../models/CourtDetails.js";

export const saveUser = async (req, res) => {
  try {
    const { firstName, lastName, phone, email, role, password } = req.body;

    if (!email || !role || !password || !firstName || !lastName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.log("pass",password);
    const hashedPassword = await bcrypt.hash(password, 10);
   // console.log("pasjskjdsjkjds",hashedPassword);
    const newUser = await User.create({
      firstName,
      lastName,
      phone,
      email,
      role,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, role: newUser.role },
      process.env.JWT_secret, { expiresIn: '1d' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000, 
    });

    res.status(200).json({ success: true, message: "Details saved successfully" });


  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("req of login")
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    if (!user.password) {
      return res.status(500).json({ success: false, message: 'User has no password set' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Incorrect password' });
    }

    return res.json({ success: true, message: 'Login successful', role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getCount = async (req, res) => {
  try {
    // console.log("Fetching users...");
   // const users = await User.find({}, { email: 1, role: 1 });
   // console.log("All users:", users);

    const courtsCount = await Court.countDocuments({});
    const officersCount = await User.countDocuments({ role: 'Officer' });
    const readersCount = await User.countDocuments({ role: 'Reader' });
   const docsCount = await User.countDocuments({ role: 'docs' });
  
   //  console.log("fetching court",courtsCount);
    res.status(200).json({
      success: true,
      courts: courtsCount,
      officers: officersCount,
      readers: readersCount,
      docs:docsCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const saveCourt = async (req, res) => {
  try {
    const { courtName, location, description } = req.body;

    if (!courtName || !location || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingCourt = await Court.findOne({ courtName });
    if (existingCourt) {
      return res.status(400).json({ message: "Court already exists" });
    }
    const newCourt = new Court({ courtName, location, description });
    await newCourt.save();

    const newCourtDetails = new CourtDetails({
      courtId: newCourt._id,
      officers: [],
      readers: [],
      documentsSigned: 0
    });
    await newCourtDetails.save();

    res.status(200).json({ message: "Court added successfully", court: newCourt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


export const getCourtDetails = async (req, res) => {
  try {
    const details = await CourtDetails.find()
      .populate("courtId", "courtName") 
      .lean();

    const formatted = details.map(d => ({
      courtName: d.courtId.courtName,
      officerCount: d.officers.length,
      readerCount: d.readers.length,
      documentsSigned: d.documentsSigned || 0
    }));

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch court details" });
  }
};

export const deleteCourt=async (req, res) => {
  try {
    const { courtName } = req.params;
    const deleted = await Court.findOneAndDelete({ courtName });

    if (!deleted) {
      return res.status(404).json({ message: "Court not found" });
    }

    res.json({ message: "Court deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const addMemberToCourt = async (req, res) => {
  try {
    console.log("Adding  to court");

    const { courtName } = req.params;
    const { email, password, role } = req.body;

    if (!email || !role) {
      return res.status(400).json({ message: "Email and role are required" });
    }

    const court = await Court.findOne({ courtName });
    if (!court) {
      return res.status(404).json({ message: "Court not found in Court collection" });
    }
    
    let courtDetails = await CourtDetails.findOne({ courtId: court._id });
    if (!courtDetails) {
      courtDetails = new CourtDetails({ courtId: court._id, officers: [], readers: [] });
      await courtDetails.save();
    }

    let user = await User.findOne({ email });

    if (user) {
      const alreadyAdded =
        (role === "Officer" && courtDetails.officers.includes(user._id)) ||
        (role === "Reader" && courtDetails.readers.includes(user._id));

      if (alreadyAdded) {
        return res.status(400).json({ message: `${role} with this email is already in this court` });
      }

      if (role === "Officer") courtDetails.officers.push(user._id);
      else courtDetails.readers.push(user._id);

      await courtDetails.save();

      return res.json({ message: `${role} already exists, added to court successfully`, userId: user._id });
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required for new users" });
    }

      const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({ email, password: hashedPassword, role });
    await user.save();

    if (role === "Officer") courtDetails.officers.push(user._id);
    else courtDetails.readers.push(user._id);

    await courtDetails.save();

    res.json({ message: `${role} created and added to court successfully`, userId: user._id });

  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
};

export const getCourtInfo = async (req, res) => {
  try {
    console.log("in court info");
    const { courtName } = req.params;
    const court = await Court.findOne({ courtName });
    if (!court) return res.status(404).json({ success: false, message: "Court not found" });

    const courtDetails = await CourtDetails.findOne({ courtId: court._id })
      .populate("officers")
      .populate("readers");

    res.json({
      success: true,
      court,
      officers: courtDetails?.officers || [],
      readers: courtDetails?.readers || [],
      documentsSigned: courtDetails?.documentsSigned || 0,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
