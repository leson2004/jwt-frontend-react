
import './App.scss';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  
} from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import _ from 'lodash'

import Nav from './components/Navigation/Nav';
import Login from './components/Login/login_new';
import Register from './components/Register/Register';
import User from './components/MangageUser/User'
import 'react-toastify/dist/ReactToastify.css'
import {  useEffect, useState } from 'react';
function App() {
  const [account,setAccount]=useState({});
  useEffect(()=>{
    let session = sessionStorage.getItem("account");
  
    if(session){
        setAccount(JSON.parse(session));
    }
  },[])

  return (
    <>
      <Router>
        {account && !_.isEmpty(account) && account.isSession && <Nav/>}
        <Switch>
            <Route path="/about">
              about
            </Route>
            <Route path="/news">
              new
            </Route>
            <Route path="/" exact>
              h
            </Route>
            <Route path="/contact">
              contact
            </Route>
            <Route path="/login">
              <Login/>
            </Route>
            <Route path="/register">
              <Register/>
            </Route>
            <Route path="/user">
              <User/>
            </Route>
            <Route path="*">
              404
            </Route>
          </Switch>
      </Router>
      <ToastContainer/>
    </>
  );
}

export default App;
