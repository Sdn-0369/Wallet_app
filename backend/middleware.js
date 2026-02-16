const {JwtSecret} = require("./routes/config");
const jwt = require("jsonwebtoken");

const authmiddleware = (req,res,next)=>{
  const authHeader =req.headers.authorization;

  if(!authHeader || !authHeader.startsWith('Bearer')){
    return res.status(403).json({
      message:"token expired or invalid"
    })
  }
  const token = authHeader.split(' ')[1];

  try{
    const decoded = jwt.verify(token,JwtSecret);

   if(decoded.userID){ 
    req.userID = decoded.userID;
      next();
  }else{
    return res.status(403).json({});
  }}
  catch(err){
    return res.status(403).json({message:"invalid token"});
  }
};

module.exports={
  authmiddleware
}