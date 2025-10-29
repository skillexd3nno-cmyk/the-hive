import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return res.status(401).json({ message: "Missing token" });
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = { id: decoded.id, isAdmin: decoded.isAdmin || false };
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
}

export function verifyTokenAndAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (!req.user?.isAdmin) return res.status(403).json({ message: "Admin required" });
    next();
  });
}

export function verifyTokenAndAuthorization(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.id === req.params.id || req.user.isAdmin) {
      next();
    } else {
      res.status(403).json({ message: "Access denied" });
    }
  });
}
