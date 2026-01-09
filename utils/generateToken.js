import jwt from 'jsonwebtoken'
const generatetoken=(res,userId)=>{
    const token =jwt.sign({id:userId},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRE});
    res.cookie("token",token,{
 httpOnly: true,
   secure: false,
sameSite: "lax",
    maxAge: 15 * 60 * 1000
    })
}
export default generatetoken;