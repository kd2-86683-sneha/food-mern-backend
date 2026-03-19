// createAdmin.js
import userModel from "./models/userModel.js";

// Plain password admin
const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123"; // plain password
const ADMIN_NAME = "Admin User";

export const createAdmin = async () => {
  try {
    // Check if admin already exists
    const adminExists = await userModel.findOne({ email: ADMIN_EMAIL });
    if (!adminExists) {
      const admin = new userModel({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD, // plain password
        role: "admin",
        cartData: {},
      });
      await admin.save();
      console.log("✅ Admin user created successfully");
    } else {
      console.log("ℹ️ Admin already exists");
    }
  } catch (error) {
    console.error("❌ Error creating admin:", error);
  }
};