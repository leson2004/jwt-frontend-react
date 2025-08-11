import {
  Switch,
  Route,
} from "react-router-dom";
import Login from '../components/Login/login_new';
import Register from '../components/Register/Register';
import User from '../components/MangageUser/User';
import PrivateRoutes from "./PrivateRoutes";

const AppRoutes=(props)=> {
    return ( 
        <>
        <Switch>
            
            <PrivateRoutes path="/users" component={User}/>
            {/* <PrivateRoutes path="/" component={User}/> */}
            <Route path="/" exact>
              h
            </Route>
            <Route path="/login">
              <Login/>
            </Route>
            <Route path="/register">
              <Register/>
            </Route>
            <Route path="*">
              404
            </Route>
          </Switch>
        </>
     );
}

export default AppRoutes;