import { useEffect,useState } from "react";
import {getAllUser,deleteUser} from '../../services/userService';
import ReactPaginate from 'react-paginate';
import ModalDelete from "./ModalDelete";

import { toast } from 'react-toastify';
import ModalCreate from "./ModalCreate";
import { useContext } from 'react';

import {MyContext} from '../../context/UserContext'

function User() {
    const [user,setUser]=useState([]);
    const [currentPage,setCurrentPage]=useState(1);
    const [totalPage,setTotalPage]=useState(0);
    const [limit,setLimit]=useState(2);
    const [showModal,setShowModal]=useState(false);
    const [dataModal,setDataModal]=useState({});
    //modal create 
    const [isShowModalCreate,setIsShowModalCreate]=useState(false);
    const [actionModalUser,setActionModalUser]=useState('CREATE');

    let {dataUsers}=useContext(MyContext);
    console.log('us',dataUsers);
    useEffect(()=>{
        getUser();
    },[currentPage])
    const getUser =async()=>{
        try {
            const response = await getAllUser(currentPage,limit);
            const users =response.DT.users;
            //console.log('group',users);
            const page=response.DT.totalPages;
            setTotalPage(page);
            setUser(users);
        } catch (err) {
            console.error("API error:", err.response?.data || err.message);
        }
    }
    const handlePageClick = async(event) => {
        const newOffset = event.selected +1;
        setCurrentPage(newOffset);

    }
    //modal
    const handleDelete=(user)=>{
        console.log("us",user);
        setShowModal(true);
        setDataModal(user);

    }
    const handleClose=()=>{
        setShowModal(false);
        setDataModal({});
    }
    const confirmDeleteUser=async()=>{
    const res=await deleteUser(dataModal);
        if(res&&res.data&&res.EC===0){
            setShowModal(false);
            await getUser();
            toast.success(res.EM);
        }else{
            handleClose();
            toast.error(res .EM);
        }
    
    }
    //create 
    const handleShowCreate=()=>{
        setIsShowModalCreate(true);
        setActionModalUser('CREATE');
        setDataModal({});
    }
    const handleCloseCreate=()=>{
        setIsShowModalCreate(false);
    }
    //edit
    const handleEdit=(user)=>{
        setIsShowModalCreate(true);
        setDataModal(user);
        setActionModalUser('UPDATE');


    }
    return ( 
        <>
        <div className='table_user container'>

            <div className="container">
                <div className="header-body">
                    <h1> Table User</h1>
                    <button type="button" className="btn btn-info me-2">Refresh</button>
                    <button type="button" className="btn btn-success" onClick={()=>{handleShowCreate()}}>Add New User</button>
                </div>
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                        <th scope="col">no</th>
                        <th scope="col">id</th>
                        <th scope="col">email</th>
                        <th scope="col">username</th>
                        <th scope="col">address</th>
                        <th scope="col">phone</th>
                        <th scope="col">group</th>
                        <th scope="col">action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {user.map((user,index)=>{
                            console.log('user',user.Group);
                            return(
                                <tr key={`row${index}`}>
                                    <th >{(currentPage-1)*limit+ index + 1}</th>
                                    <th >{user.id}</th>
                                    <td>{user.email}</td>
                                    <td>{user.username}</td>
                                    <td>{user.address}</td>
                                    <td>{user.phone}</td>
                                    {<td>{user.Group?user.Group.name:''}</td>/*lưu ý khi user.Group trả về undefine -> việc truy cập user.Group.name sẽ dẫn đến lỗi  */}
                                    <td>
                                        <button type="button" className="btn btn-primary" onClick={()=>{handleEdit(user)}}>Edit</button>
                                    </td>
                                    <td>
                                        <button type="button" className="btn btn-danger" onClick={()=>{handleDelete(user)}}>Delete</button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                    </table>
            </div>
        </div>
        <div className="user-footer">
            <ReactPaginate
                nextLabel="next >"
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                marginPagesDisplayed={2}
                pageCount={totalPage}
                previousLabel="< previous"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousClassName="page-item"
                previousLinkClassName="page-link"
                nextClassName="page-item"
                nextLinkClassName="page-link"
                breakLabel="..."
                breakClassName="page-item"
                breakLinkClassName="page-link"
                containerClassName="pagination"
                activeClassName="active"
                renderOnZeroPageCount={null}
            />
        </div>
        <ModalDelete show={showModal} handleClose={handleClose} confirmDeleteUser={confirmDeleteUser} dataModal={dataModal}/>
        <ModalCreate 
            action={actionModalUser} 
            isShowModalCreate={isShowModalCreate} 
            handleCloseCreate={handleCloseCreate} 
            dataModal={dataModal}
            loadPage={getUser}
        />
        </>
     );
}

export default User;