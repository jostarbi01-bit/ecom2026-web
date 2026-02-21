// rafce
import React, { useState, useEffect } from "react";
import { getListAllUsers } from "../../api/admin";
import useEcomStore from "../../store/ecom-store";
import { changeUserStatus, changeUserRole } from "../../api/admin";
import { toast } from "react-toastify";

const TableUsers = () => {
  const token = useEcomStore((state) => state.token);
  const [users, setUsers] = useState([]);

  const handleGetUsers = (token) => {
    getListAllUsers(token)
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => console.log(err));
  };

   useEffect(() => {
    // code body
    handleGetUsers(token);
  }, []);

  const handleChangeUserStatus = (userId, userStatus) => {
    // console.log(userId, userStatus);
    const value = {
      id: userId,
      enabled: !userStatus,
    };

    if (userId > 2) {
        changeUserStatus(token, value)
        .then((res) => {
        console.log(res);
        handleGetUsers(token);
        toast.success("Update Status Success!!");
        })
      .catch((err) => console.log(err));
    }else{
      toast.success("Use super admin to access!!");
     }
  
  };

  const handleChangeUserRole = (userId, userRole) => {
    //  console.log(userId, userRole);
    const value = {
      id: userId,
      role: userRole,
    };
     if (userId > 2 ) {
       changeUserRole(token, value)
      .then((res) => {
        console.log(res);
        handleGetUsers(token);
        toast.success("Update Role Success!!");
      }) .catch((err) => console.log(err));
     } else{
      toast.success("Use super admin to access!!");
     }
          

  };

  console.log(users);
  return (
    <div className="container mx-auto p-4 bg-white shadow-md">
      <table className="w-full">
        <thead>
          <tr>
            <th>ลำดับ</th>
            <th>Email</th>
            {/* <th>วันที่แก้ไขล่าสุด</th> */}
            <th>สิทธิ์</th>
            <th>สถานะ</th>
            <th>จัดการ</th>
          </tr>
        </thead>

        <tbody>
          {users?.map((el, i) => (
            <tr key={el.id}>
              <td>{i + 1}</td>
              <td>{el.email}</td>
              {/* <td>{el.updatedAt}</td> */}

              <td>
                <select
                  onChange={(e) => handleChangeUserRole(el.id, e.target.value)}
                  value={el.role}  >
                  <option>user</option>
                  <option>admin</option>
                </select>
              </td>

              <td   >        
                {
                el.enabled ?  
                 <span className="bg-green-500 text-white p-1 rounded-md shadow-md"> Active </span>   
                : 
                  "Inactive"                      
                }
              </td>
              
              <td>
                <button   
                  onClick={() => handleChangeUserStatus(el.id, el.enabled)}  >
                  
                  {el.enabled  ? 
                    <span className="bg-gray-500 text-white p-1 rounded-md shadow-md"> 
                     Disable 
                    </span>             
                  : 
                    <span className="bg-blue-500 text-white p-1 rounded-md shadow-md"> 
                     Enable 
                    </span>   
                  }
                </button>
              
              </td>
            </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
};

export default TableUsers;
