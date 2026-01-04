import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_key_123";
const JWT_EXPIRE = process.env.JWT_EXPIRE || "7d";

export const generateToken = (id, role = "user") => {
  return jwt.sign(
    { id, role },        // ✅ payload (ONLY data)
    JWT_SECRET,          // ✅ secret key
    { expiresIn: JWT_EXPIRE } // ✅ expiry time
  );
};
