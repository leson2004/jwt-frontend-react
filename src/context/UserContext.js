import { createContext, useEffect, useState } from "react";
//import { useLocation } from 'react-router-dom';

import {getAccount} from '../services/userService'

const MyContext = createContext();
const UserContext =({children})=>{
   // const location = useLocation()
   const defaultUser = {
    isLoading:true,
    authenticated:false,
    token:'fake token',
    account:{}
}
    const [dataUsers,setUser]=useState(defaultUser)
const loginContext=(userData)=>{
    setUser({...userData,isLoading:false});
}
const logOut=()=>{
    console.log('ala');
}
const fetchAccountData=async()=>{
    try {
        
        const response= await getAccount();
        if(response&&response.EC===0){
            let groupWithRoles = response.DT.role;
            let email = response.DT.email;
            let username = response.DT.username;
            let token = response.DT.access_token;
            let data ={
                authenticated:true,
                token,
                account:{
                    email,username,groupWithRoles
                }
            }
             setTimeout(()=>{
                setUser(data);
             },1000)
        }else{
            setUser({...defaultUser,isLoading:false})
        }
    } catch (err) {
        console.error("API error:", err.response?.data || err.message);
    }
}
useEffect(()=>{
   if(window.location.pathname !=='/' || window.location.pathname !=='/login'){

       fetchAccountData();
   }
},[]);
return(
    <MyContext.Provider value={{dataUsers,loginContext,logOut}}>
      {children}
    </MyContext.Provider>
)
}
export {MyContext,UserContext} ;