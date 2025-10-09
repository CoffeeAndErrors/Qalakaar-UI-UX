import jwt from "jsonwebtoken";

// Define allowed roles globally
export const ROLES = ["ARTIST", "CLIENT", "ADMIN","COORDINATOR"];

export function auth(allowedRoles = []) {
  return (req, res, next) => {
    try {
      
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided" });
      }

      const token = authHeader.split(" ")[1];

      const payload = jwt.verify(token, process.env.JWT_SECRET);

      req.user = {
        id: payload.userId,
        role: payload.role,
      };

      if (allowedRoles.length > 0) {
        if (!ROLES.includes(payload.role)) {
          return res.status(403).json({ message: "Unknown role" });
        }
        if (!allowedRoles.includes(payload.role)) {
          return res.status(403).json({ message: "Forbidden: insufficient role" });
        }
      }

      next();
    } catch (err) {
      console.error("Auth error:", err.message);
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
}
export const adminOnly = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};