import { User } from "../../db/models/user.model.js";

export const register = async (req, res, next) => {

  try {

    // Check user existence
    
    const result =await User.findOne({where :{ email : req.body.email}}) // {}  | null

    if(result){
      return res.status(409).json({success : false , message : "user Already Exist "})
    }
    // add user to db  >> create

    const createdUser =await  User.create(req.body , {
      fields : ["userName" , "email" , "password" , "dob" , "age"]
    })
    return res.status(201).json({success : true , message : "User Created Successfully" , data:createdUser})

   
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

// login 
export const Login = async (req,res,next) =>{
  try {
    // check user existence
  const userExist =await User.findOne({where : {email : req.body.email},
    attributes : ["password" , ["id" , "userId"]] //Alice
}) // {} | null
  // fail case
  if(!userExist || userExist.password != req.body.password){
    return res.status(401).json({success: false , message : "invalid credentials"})
  }
  // success user login
  return res.status(201).json({success:true , message:"Login Successfully", data:userExist})
  } catch (error) {
    return res.status(500).json({success:false , error})
  }
}