
import './Nav.scss'
import { NavLink } from 'react-router-dom/cjs/react-router-dom.min';
function Nav(props) {
    return ( 
        <div className="topnav">
            <NavLink to="/" >Home</NavLink>
            <NavLink to="/news">News</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/about">About</NavLink>
            {/* <NavLink to="/login">Login</NavLink>  */}
        </div>
     );
}

export default Nav;