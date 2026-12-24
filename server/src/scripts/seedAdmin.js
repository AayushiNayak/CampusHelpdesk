
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@campushelpdesk.local";

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Admin account already exists");
      process.exit(0);
    }

    const password = await bcrypt.hash("ChangeMe123!", 12);

    await User.create({
      name: "Campus Administrator",
      email,
      password,
      role: "admin"
    });

    console.log("Admin account created");
    console.log("Email:", email);
    console.log("Temporary password: ChangeMe123!");
    console.log("Change the temporary password before using this account.");

    process.exit(0);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exit(1);
  }
};

seedAdmin();
