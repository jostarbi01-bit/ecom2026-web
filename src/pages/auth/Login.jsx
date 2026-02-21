// rafce
import { useState } from "react";
import { toast } from "react-toastify";
import useEcomStore from "../../store/ecom-store";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const actionLogin = useEcomStore((state) => state.actionLogin);
  const navigator = useNavigate();
  // const token = useEcomStore((state) => state.token);
  
  const [form, setForm] = useState({
    email: "", password: ""
  });

  const handleOnchange = (e) => {
    // console.log (e.target.name , e.target.value)
    setForm({ ...form, [e.target.name]: e.target.value
    })
  }
  const roleRedirect =  (role) => {
    if (role === "admin") { navigator("/admin")
    } else if (role === "user") { navigator("/Shop")    
    } else { navigator("/Login") }
  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("event  s: " ,e);
    try {
      const res = await actionLogin(form);
      roleRedirect( res.data.payload.role);
      toast.success(`Success Welcome Back!! :: ${res.data.payload.email}    `);
      console.log("user data is: " ,res);
      // console.log("role is: " , res.data.payload.role);  
    } catch (err) {
      const errMsg = err.response?.data?.message;
      roleRedirect( "Not user");
      toast.error(errMsg); console.log(err);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200" >
      <div className="w-full shadow-md bg-white p-8 max-w-md rounded">
        <h1 className="text-2xl text-center my-4 font-bold">Login</h1>

        <form onSubmit={handleSubmit}  >
          <div className="space-y-4">
            <div>
              <input onChange={handleOnchange} type="Email" name="email"
                placeholder="Email" className={`border w-full px-3 py-2 rounded
              focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:border-transparent `}
              />
            </div>

            <div>
              <input onChange={handleOnchange} name="password"
                placeholder="Password" type="password" // type="password"
                className={`border w-full px-3 py-2 rounded
                focus:outline-none focus:ring-2 focus:ring-blue-500
                focus:border-transparent  `}
              />
            </div>

            <button
              className="bg-blue-500 rounded-md w-full text-white font-bold py-2 shadow
               hover:bg-blue-700 ">
              Login
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

