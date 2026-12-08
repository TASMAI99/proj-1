import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function login (req, res) {
  const { email, password } = req.body;

  if(!email || !password){
    return res.status(400).json({message: "Email or Password is missing"})
  }
      const user = await User.findOne({ email: email.toLowerCase().trim() });
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

          // 3. compare the typed password with the hashed one
          const isMatch = await bcrypt.compare(password, user.password);
          if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
          }
      
          // 4. create the token
          const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
          );
      
          // 5. send the token and basic user info (never the password)
          res.status(200).json({
            token,
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              role: user.role,
            },
          });

}