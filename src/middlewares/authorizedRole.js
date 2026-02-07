import AppError from "../../utils/AppError.js";
const authorizedRoles = (...role)=>{
    return (req,res,next) =>{
       
        if(!role.includes(req.user.role)){
              throw new AppError("You are not allowed to access this resource", 403);
        }
        next();
    }
}

export default authorizedRoles;
