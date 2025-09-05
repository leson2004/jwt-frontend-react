import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import _ from 'lodash';

import {getGroup,createNewUser,updateUser} from '../../services/userService';
import { toast } from 'react-toastify';

function ModalCreate(props) {

    const defaultUserData={
        email:'',
        password:'',
        username:'',
        address:'',
        sex:'',
        phone:'',
        groupId:''
    }
    const defaultValidUserData={
        email:true,
        password:true,
        username:true,
        address:true,
        sex:true,
        phone:true,
        groupId:true
    }
    const [userData,setUserData]=useState(defaultUserData);
    const [validUserData,setValidUserData]=useState(defaultValidUserData);
     const [group,setGroup]=useState([]);
    useEffect(()=>{

        fetchGroup();
    },[])
    useEffect(()=>{
        if(props.action==='UPDATE'){
          const user=props.dataModal;
          console.log('org',user);
          console.log('data u',{...user,groupId:user.Group?user.Group.id:''})
          setUserData({...user,groupId:user.Group?user.Group.id:''});
          //setValidUserData(defaultValidUserData);
        }
        // else{
        //   setUserData(defaultUserData);
        //   setValidUserData(defaultValidUserData);
        // }
    },[props.dataModal])

    const fetchGroup=async()=>{
        try {
          let groups=await getGroup();
          setGroup(groups.DT);
        } catch (err) {
           console.error("API error:", err.response?.data || err.message);
        }
    }
    //value input 
    const handleOnchangeInput=(value,name)=>{
        //data
        let _userData=_.cloneDeep(userData);
        _userData[name]=value;
        setUserData(_userData);
        //check valid
        let _userValid=_.cloneDeep(validUserData);
        _userValid[name]=true;
        setValidUserData(_userValid);   
    }
    //check valid 
    const checkValidDataInput=()=>{
        let check=true;
        const valueUser=['email','username','password','address','sex','phone','groupId'];
        setValidUserData(defaultValidUserData);
        let _dataValid=_.cloneDeep(validUserData);
        for (let i=0;i<valueUser.length;i++){
          let data=valueUser[i];
          if(userData[data]===''||userData[data]===null){
              //setValidUserData[data]=false; không xét được .
            // console.log(_dataValid);
            // console.log(_dataValid[data]);

            _dataValid[data]=false;
            setValidUserData(_dataValid);
            check = false;
          }
        }
        
        return check ;
    }

    const handleCreate=async()=>{
        const check = await checkValidDataInput();
        if(check){
          const response = props.action==='CREATE'?await createNewUser(userData):await updateUser(userData);
         // console.log('res',response);
         
          //console.log('data',data);// khi response từ data trả về sẽ trả về 1 object mới , nên dùng response.EC hay response.EM sẽ không có kết quả 
          if(response.EC===0){
            toast.success(response.EM);
            props.loadPage();
            props.handleCloseCreate();
            setUserData(defaultUserData);
          }else if(response.EC===1){
            const _dataCheck=_.cloneDeep(validUserData);
            _dataCheck[response.DT]=false ; 
            setValidUserData(_dataCheck);
            toast.error(response.EM);
          }else{
            toast.error(response.EM);
          }
          
          
        }
        if(!check){
          toast.error('You need to enter complete information');
          
        }
        console.log('data',userData)
    }

    // close modal :
    const closeModal=()=>{
      props.handleCloseCreate();
      setUserData({...defaultUserData,groupId:group[0].id});
      setValidUserData(defaultValidUserData);
      
    }
  return (

    
    <Modal
        size="lg"
        show={props.isShowModalCreate} 
        onHide={()=>{closeModal()}}
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          {props.action==='CREATE'?'Create New User':'Edit User'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <>
           <div className='content-body row'>
                <div className="mb-3 col-sm-6">
                  <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                  <input type="email" 
                    className={`${validUserData.email?'form-control':'form-control is-invalid'}`} 
                    id="exampleInputEmail1" value={userData.email} 
                    onChange={(e)=>handleOnchangeInput(e.target.value,'email')}
                    disabled={props.action==='UPDATE'?true:false}
                  />
                </div>
                <div className="mb-3 col-sm-6">
                  <label htmlFor="Phone" className="form-label">Phone number</label>
                  <input type="text"
                    className={`${validUserData.phone?'form-control':'form-control is-invalid'}`} 
                    id="Phone" value={userData.phone} 
                    onChange={(e)=>handleOnchangeInput(e.target.value,'phone')}
                    disabled={props.action==='UPDATE'?true:false}
                  />
                </div>
                <div className="mb-3 col-sm-6">
                  <label htmlFor="name" className="form-label">User name</label>
                  <input type="text" 
                    className={`${validUserData.username?'form-control':'form-control is-invalid'}`} 
                    id="name" value={userData.username} 
                    onChange={(e)=>handleOnchangeInput(e.target.value,'username')}
                  />
                </div>
                <div className="mb-3 col-sm-6">
                  { props.action==='CREATE'&&
                  <>
                    <label htmlFor="Password" className="form-label">Password</label>
                    <input type="password" 
                    
                      id="Password" 
                      className={`${validUserData.password?'form-control':'form-control is-invalid'}`} 
                      value={userData.password} 
                      onChange={(e)=>handleOnchangeInput(e.target.value,'password')}
                    />
                  </>}
                </div>
                <div className="mb-3 col-sm-12">
                  <label htmlFor="Address" className="form-label">Address</label>
                  <input type="text" 
                    className={`${validUserData.address?'form-control':'form-control is-invalid'}`} 
                    id="Address" value={userData.address} 
                    onChange={(e)=>handleOnchangeInput(e.target.value,'address')}
                  />
                </div>
                <div className=" col-sm-6">
                    <label htmlFor="Gender" className="form-label">Gender</label>
                    <select className={`${validUserData.sex?'form-select':"form-select is-invalid"}`} id="floatingSelect" aria-label="Floating label select example" onChange={(e)=>{handleOnchangeInput(e.target.value,'sex')}}>
                        <option defaultValue>Open this select menu</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="others">Others</option>
                    </select>
                </div>
                <div className=" col-sm-6">
                    <label htmlFor="Gender" className="form-label">Group</label>
                    <select 
                      className={`${validUserData.groupId?'form-select':'form-select is-invalid'}`} 
                      id="floatingSelect" aria-label="Floating label select example" 
                      onChange={(e)=>{handleOnchangeInput(e.target.value,'groupId')}}
                      value={userData.groupId}
                      >
                        {group.map((item ,index)=>{
                            return(
                                <option key={`item${index}`} value={`${item.id}`}>{item.name}</option>
                            )
                        })}
                    </select>
                </div>
            </div>
        </>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={()=>{
          closeModal()
          }}>Close</Button>
        <Button variant="primary" 
        onClick={()=>{
         handleCreate();
        }              
        }> Save Changes</Button>
      </Modal.Footer>
    </Modal>
  );
}
export default ModalCreate;