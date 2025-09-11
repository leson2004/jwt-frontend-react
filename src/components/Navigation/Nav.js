
import { useEffect, useState } from 'react';
import './Nav.scss'
import { NavLink } from 'react-router-dom/cjs/react-router-dom.min';
import { useLocation } from 'react-router-dom';
import { useContext } from 'react';

import {MyContext} from '../../context/UserContext';
function Nav(props) {
    const location = useLocation();
    const {dataUsers} =useContext(MyContext);
    if(dataUsers&&dataUsers.authenticated===true || location.pathname==='/' ){
        return ( 
            <>
                    <div className="topnav">
                        <NavLink to="/" >Home</NavLink>
                        <NavLink to="/users">News</NavLink>
                        <NavLink to="/contact">Contact</NavLink>
                        <NavLink to="/about">About</NavLink>
                        {/* <NavLink to="/login">Login</NavLink>  */}
                    </div>
            </>
        );
    }else{
        return (
            <></>
        )
    }
}

export default Nav;