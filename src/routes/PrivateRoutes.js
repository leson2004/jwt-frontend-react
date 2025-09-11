import { useEffect } from "react";
import { useHistory } from "react-router-dom";
import {  Route } from "react-router-dom";
import { useContext } from 'react';
import { Redirect } from "react-router-dom/cjs/react-router-dom";

import {MyContext} from '../context/UserContext'
const PrivateRoutes=(props)=> {
   // let history = useHistory();
    const {dataUsers} =useContext(MyContext);
   if(dataUsers&&dataUsers.authenticated===true){
        return ( 
        <>
        <Route path={props.path} component={props.component} />
        </>
     );
    }else{
        return(

        <>
        <Redirect to="/login"></Redirect>
        </>
        )
    }
    
}

export default PrivateRoutes;