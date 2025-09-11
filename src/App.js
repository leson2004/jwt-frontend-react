
import './App.scss';
import {BrowserRouter as Router} from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
//import {  useEffect, useState } from 'react';
import { DNA } from 'react-loader-spinner';
import { useContext } from 'react';

import {MyContext} from './context/UserContext';
import Nav from './components/Navigation/Nav';
import AppRoutes from './routes/AppRoutes';

function App() {
  const {dataUsers} =useContext(MyContext);
  // const [account,setAccount]=useState({});
  // useEffect(()=>{
  //   let session = sessionStorage.getItem("account");
  
  //   if(session){
  //       setAccount(JSON.parse(session));
  //   }
  // },[])
 
     
     return (
      <>
        <Router>
          {dataUsers&&dataUsers.isLoading===true ?
            <>
              <div>
                <DNA
                  visible={true}
                  height="80"
                  width="80"
                  ariaLabel="dna-loading"
                  wrapperStyle={{}}
                  wrapperClass="dna-wrapper"
                />
                <div>loading.....</div>
              </div>
            </>
             :
            <>
              <div className='app-header'> <Nav/></div>
              <div className='app-container'> <AppRoutes/></div>
            </> 
          }
        </Router>
        <ToastContainer/>
      </>
     )
  }
  

export default App;
