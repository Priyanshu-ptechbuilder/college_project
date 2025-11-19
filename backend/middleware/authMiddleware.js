// authMiddleware.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const verifyUser = async (req, res, next) => {
  try {
    const authHeader = req.headers?.authorization;
    if (!authHeader) {
      return res.status(401).json({ success: false, error: 'Authorization header missing' });
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ success: false, error: 'Authorization header malformed' });
    }

    const token = parts[1];
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    if (!decoded || !decoded._id) {
      return res.status(401).json({ success: false, error: 'Token not valid' });
    }

    // Correct findById usage and select out password
    const user = await User.findById(decoded._id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('verifyUser error:', error); // log actual error
    // If jwt.verify threw a TokenExpiredError or JsonWebTokenError return 401
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, error: 'Token expired' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ success: false, error: 'Token invalid' });
    }
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export default verifyUser;

/*  previously code by yousif 
// to verify the user
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
// we will check the token which was store in local storage or access it from authContext.jsx

const verifyUser = async( req, res, next) => {
    try{
        const token= req.headers.authorization.split(' ')[1];
        if(!token){
            return res.status(404).json({success: false, error: "Token Not Provided"})
        }
        
        const decoded = await jwt.verify(token, process.env.JWT_KEY)
        if(!decoded){
            return res.status(404).json({success: false, error: "Token Not Valid"})
            
        }
        const user = await User.findById({_id: decoded._id}.select('-password'))
        if(!user){
            return res.status(404).json({success: false, error: "User Not Found"})}
            
            req.user= user
            next()
            
        }catch(error){
        return res.status(500).json({success: false, error: "server error"})

    }
}



export default verifyUser


*/