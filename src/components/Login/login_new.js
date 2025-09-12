import { useState ,useEffect} from 'react';
import './Login.scss';
import { useHistory } from "react-router-dom";
import { toast } from 'react-toastify';
import {loginUser} from '../../services/userService';
import { useContext } from 'react';


import {MyContext} from '../../context/UserContext'
const Login= ()=> {
     let history = useHistory();
     const [valueLogin,setValueLogin]=useState('');
     const [valuePassword,setValuePassword]=useState('');
     const defaultObjectValidInput={
        isValidLogin:true,
        isValidPassword:true
     }
     const [ObjectValidInput,setObjectValidInput]=useState(defaultObjectValidInput);
     const checkValid=()=>{
        if(!valueLogin){
            setObjectValidInput(defaultObjectValidInput);
            toast.error('Please enter your email address or phone number');
            setObjectValidInput({...ObjectValidInput,isValidLogin:false});
            return false;

        }
        if(!valuePassword){
            setObjectValidInput(defaultObjectValidInput);
            toast.error('Please enter your password');
            setObjectValidInput({...ObjectValidInput,isValidPassword:false});
            return false;

        }
        return true;
     }
     const {loginContext}=useContext(MyContext);
     const handleLogin=async()=>{
        const checkValidInput =checkValid();
        if(checkValidInput===true){
            try {
                const response = await loginUser(valueLogin,valuePassword);
                if(response&&response.EC===0){
                    const token = response.DT.token;
                const data={
                    authenticated:true,
                    token,
                    account:{
                        email:response.DT.email,
                        username:response.DT.username
                    }
                }
                loginContext(data);
                localStorage.setItem('jwt', token);
               // sessionStorage.setItem("account", JSON.stringify(data));
                history.push('/user');
               // window.location.reload();
            }else{
                toast.error(response.EM);
            }
            } catch (err) {
                console.error("API error:", err.response?.data || err.message);
            }
        }

     }
    function handleClick() {
        history.push("/register");
    }
    const handlePressEnter=(event)=>{
        if(event.key ==='Enter'){
            handleLogin();
        }

    }
    // khi load trang ban đầu sẽ chuyển ..
     const {dataUsers} =useContext(MyContext);
    useEffect(()=>{
            
            if(dataUsers&&dataUsers.authenticated===true){
                history.push('/');
            }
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
                        <input 
                            type='text' 
                            className={` ${ObjectValidInput.isValidLogin?'form-control':'is-invalid form-control'}`} 
                            placeholder='Address email or phone number'
                            value={valueLogin}
                            onChange={(e)=>setValueLogin(e.target.value)}
                        />
                        <input 
                            type='password' 
                            className={` ${ObjectValidInput.isValidPassword?'form-control':'is-invalid form-control'}`}
                            placeholder='Password'
                            value={valuePassword}
                            onChange={(e)=>setValuePassword(e.target.value)}
                            onKeyDown={(e)=>{handlePressEnter(e)}}
                            
                        />
                        <button className='btn btn-primary' onClick={()=>handleLogin()}>Login</button>
                        <span className='text-center'>
                            <a className='forgot-password' href='#'>Forgot your password?</a>

                        </span>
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

export default Login ;