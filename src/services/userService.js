import axios from "axios";
const registerNewUser=async(email,password,username,phone)=>{
   return await axios.post('http://localhost:3001/api/v1/register-api',{email,password,username,phone}) 
        
            
}
const loginUser = async (loginValue,loginPassword)=>{
   return await axios.post('http://localhost:3001/api/v1/login',{loginValue,loginPassword})
}
export {registerNewUser,loginUser};