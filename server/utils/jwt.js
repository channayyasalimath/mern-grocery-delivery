const jwt = require("jsonwebtoken");

const jwtAuthMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization) {
    return res.status(401).json({ error: "Token Not Found" });
  }

  const token = authorization.split(" ")[1];
  if (!token) {
    return res.status(404).json({ error: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log(err);
    res.status(401).json({ error: "Invalid Token" });
  }
};

const generateToken = (userData) => {
  return jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: "1h" });
};

// const isAdmin=(req,res,next)=>{
//   if(req.user && req.user.role==="admin"){
//     next()
//   }else{
//     res.status(403).json({message:"Admin Access denied"})
//   }
// }

module.exports = { jwtAuthMiddleware, generateToken, isAdmin };
