import bcrypt from "bcryptjs";

const generateHash = async () => {
  const hash = await bcrypt.hash("12345678", 10);
  console.log("Hashed Password:", hash);
};

generateHash();