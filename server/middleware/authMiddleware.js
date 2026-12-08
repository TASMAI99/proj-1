import jwt from "jsonwebtoken"

export default function protect(req, res, next) {
    const header = req.headers.authorization;

     if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  const token = header.split(" ")[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();

  } catch (error) {
    res.status(401).json({message: "Token is Invalid or Expired"})
  }
}



export const editorOnly = (req, res, next) => {
  if (req.user.role === "viewer") {
    return res.status(403).json({ message: "Viewers cannot do this action" });
  }

  next();
};