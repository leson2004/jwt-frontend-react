import { useEffect ,useState} from "react";
import { useHistory } from "react-router-dom";

import {  toast } from 'react-toastify';

import { registerNewUser } from "../../services/userService";

function Register() {
  let history = useHistory();

  const [email,setEmail]=useState('');
  const [phone,setPhone]=useState('');
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [rePassword,setRePassword]=useState('');
  
  let userInvalid ={ email:true, phone:true ,username:true, password:true,rePassword:true };
  const [isValid, setIsValid]=useState(userInvalid);


  function handleClick() {
    history.push("/login");
  }
  const handleSubmit=async()=>{
    const checkValid = checkValidate();
    if(checkValid===true){
       const response= await registerNewUser(email,password,username,phone);
       const dataService= response.data;
       if(+dataService.EC===0){
            toast.success(dataService.EM);
       }else{
            toast.error(dataService.EM);
       }

    }

  }
  const checkValidate=()=>{
    if(!email){
        toast.error('email must not empty !');
        setIsValid({...userInvalid,email:false});
        return false ;
    }
    if(!phone){
        toast.error('phone must not empty !');
        setIsValid({...userInvalid,phone:false})
        return false ;
    }
    if(!username){
        toast.error('username must not empty !');
        return false ;
    }
    if(!password){
        toast.error('password must not empty !');
        return false ;
    }
    if(!rePassword){
        toast.error('re-password must not empty !');
        return false ;
    }
    if(rePassword !== password){
        toast.error('re-password false  !');
        return false ;
    }
    
    return true;
  }
  useEffect(()=>{
    // axios.get('http://localhost:3001/api/v1/test-api') 
    // .then((data)=>{
    //     console.log('data',data);
    // })
    
  },[])

  return (
    <div className="login-container ">
            <div className="container">
                <div className="row px-3 px-sm-0">
                    <div className="content-left col-12 d-none col-sm-7 d-sm-block">
                        <div className='brand'> ACV</div>
                        <div className='detail'> it helps you connect and share with the people in your life </div>
                    </div>
                    <div className="content-right col-sm-5 d-flex flex-column gap-3 py-3">
                        <div className='brand d-sm-none'> ADV</div>
                        <div className="">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="text" className={` ${isValid.email?'form-control':'is-invalid form-control'}`} id="email"  placeholder="email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
                        </div>
                        <div className="">
                            <label htmlFor="phoneNumber" className="form-label">Phone</label>
                            <input type="text" className={` ${isValid.phone?'form-control':'is-invalid form-control'}`} id="phoneNumber" placeholder="phone number" value={phone} onChange={(e)=>{setPhone(e.target.value)}}/>
                        </div>
                        <div className="">
                            <label htmlFor="username" className="form-label">Username</label>
                            <input type="text" className={` ${isValid.username?'form-control':'is-invalid form-control'}`} id="username"  placeholder="username" value={username} onChange={(e)=>{setUsername(e.target.value)}}/>
                        </div>     
                        <div className="">
                            <label htmlFor="password" className="form-label">Password</label>
                             <input type='password' className={` ${isValid.password?'form-control':'is-invalid form-control'}`} id="password" placeholder='Password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
                        </div>   
                        <div className="">
                            <label htmlFor="re-enter" className="form-label">re-enter password</label>
                             <input type='password' className={` ${isValid.rePassword?'form-control':'is-invalid form-control'}`} id="re-enter" placeholder='re-enter password' value={rePassword} onChange={(e)=>{setRePassword(e.target.value)}}/>
                        </div>   

                        
                        <button className='btn btn-primary' onClick={()=>{handleSubmit()}}>Register</button>
                        
                        <hr/>
                        <div className='text-center'>
                            <button className='btn btn-primary' onClick={handleClick}>Create new account</button>

                        </div>

                    </div>

                </div>
            </div>

        </div>
  );
}
export default Register;