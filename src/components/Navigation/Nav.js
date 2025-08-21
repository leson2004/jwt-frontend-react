
import { useEffect, useState } from 'react';
import './Nav.scss'
import { NavLink } from 'react-router-dom/cjs/react-router-dom.min';
import { useLocation } from 'react-router-dom';
function Nav(props) {
    const location = useLocation();
    const [isShow,setShow]=useState(true);
    useEffect(()=>{
        if(location.pathname==='/login'){
        setShow(false);
        }
    },[])
    return ( 
        
        <>

            { isShow &&
                <div className="topnav">
                    <NavLink to="/" >Home</NavLink>
                    <NavLink to="/users">News</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                    <NavLink to="/about">About</NavLink>
                    {/* <NavLink to="/login">Login</NavLink>  */}
                </div>
            }
        </>
     );
}

export default Nav;