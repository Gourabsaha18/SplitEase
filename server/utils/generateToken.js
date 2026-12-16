
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  const secretKey = process.env.JWT_SECRET;

  if (!secretKey) {
    throw new Error("JWT_SECRET is missing from server/.env");
  }

  return jwt.sign(
    { userId: id },
    secretKey,
    { expiresIn: "1d" }
  );
};

module.exports = generateToken;
