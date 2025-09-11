import axios from '../setup/axios'
const registerNewUser=async(email,password,username,phone)=>{
   return await axios.post('/api/v1/register-api',{email,password,username,phone})          
}
const loginUser = async (loginValue,loginPassword)=>{
   return await axios.post('/api/v1/login',{loginValue,loginPassword})
}
const getAllUser =async(page,limit)=>{
   return await axios.get(`/api/v1/user/read?page=${page}&limit=${limit}`);
}
const deleteUser =async(user)=>{
   return await axios.delete(`/api/v1/user/delete`,{data:{id:user.id}});
}
const getGroup = async ()=>{
   return await axios.get(`/api/v1/group/read`)
}
const createNewUser = async(data)=>{
    return await axios.post('/api/v1/user/create',{data});
}
const updateUser =async(data)=>{
   return await axios.put('/api/v1/user/edit',{...data});
}
const getAccount=async()=>{
   return await axios.get('/api/v1/account');
}
export {registerNewUser,loginUser,getAllUser,deleteUser,getGroup,createNewUser,updateUser,getAccount};