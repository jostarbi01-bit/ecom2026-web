// // rafce
import axios from "axios";
import { useState, } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useEcomStore from "../../store/ecom-store";
// import { clone } from "lodash";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import zxcvbn from "zxcvbn";
// import { zodResolver } from "@hookform/resolvers/zod";


// const registerSchema = z
//   .object({
//     email: z.string().email({ message: "Invalid email!!!" }),
//     password: z.string().min(8, { message: "Password ต้องมากกว่า 8 ตัวอักษร" }),
//     confirmPassword: z.string(),
//   })
//   .refine((data) => data.password === data.confirmPassword, {
//     message: "Password มันบ่ตรงกันเด้อ",
//     path: ["confirmPassword"],
//   });

// const Register = () => {
// Javascript
// const [passwordScore, setPasswordScore] = useState(0);

// const {
//   register,
//   handleSubmit,
//   watch,
//   formState: { errors },
// } = useForm({
//   resolver: zodResolver(registerSchema),
// });

// const validatePassword = () => {
//   let password = watch().password;
//   return zxcvbn(password ? password : "").score;
// };
// useEffect(() => {
//   setPasswordScore(validatePassword());
// }, [watch().password]);

// const onSubmit = async (data) => {
//   // const passwordScore = zxcvbn(data.password).score;
//   // console.log(passwordScore);
//   // if (passwordScore < 3) {
//   //   toast.warning("Password บ่ Strong!!!!!");
//   //   return;
//   // }
//   // console.log("ok ลูกพี่");
//   // Send to Back
//   try {
//     const res = await axios.post("http://localhost:5001/api/register", data);

//     console.log(res.data);
//     toast.success(res.data);
//   } catch (err) {
//     const errMsg = err.response?.data?.message;
//     toast.error(errMsg);
//     console.log(err);
//   }
// };

// // const tam = Array.from(Array(5))
// // console.log(tam)
// console.log(passwordScore);
//   return (
//     <div
//       className="min-h-screen flex 
//     items-center justify-center bg-gray-100"
//     >
//       <div className="w-full shadow-md bg-white p-8 max-w-md">
//         <h1 className="text-2xl text-center my-4 font-bold">Register</h1>

//         <form onSubmit={handleSubmit(onSubmit)}>
//           <div className="space-y-4">
//             <div>
//               <input
//                 {...register("email")}
//                 placeholder="Email"
//                 className={`border w-full px-3 py-2 rounded
//             focus:outline-none focus:ring-2 focus:ring-blue-500
//             focus:border-transparent
//             ${errors.email && "border-red-500"}
//             `}
//               />
//               {errors.email && (
//                 <p className="text-red-500 text-sm">{errors.email.message}</p>
//               )}
//             </div>

//             <div>
//               <input
//                 {...register("password")}
//                 placeholder="Password"
//                 type="password"
//                 className={`border w-full px-3 py-2 rounded
//                 focus:outline-none focus:ring-2 focus:ring-blue-500
//                 focus:border-transparent
//                 ${errors.password && "border-red-500"}
//                 `}
//               />

//               {errors.password && (
//                 <p className="text-red-500 text-sm">
//                   {errors.password.message}
//                 </p>
//               )}
//               {watch().password?.length > 0 && (
//                 <div className="flex mt-2">
//                   {Array.from(Array(5).keys()).map((item, index) => (
//                     <span className="w-1/5 px-1" key={index}>
//                       <div
//                         className={`rounded h-2 ${
//                           passwordScore <= 2
//                             ? "bg-red-500"
//                             : passwordScore < 4
//                             ? "bg-yellow-500"
//                             : "bg-green-500"
//                         }
//               `}
//                       ></div>
//                     </span>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div>
//               <input {...register("confirmPassword")} 
//               type="password"
//                placeholder="Confirm Password"
//               className={`border w-full px-3 py-2 rounded
//                 focus:outline-none focus:ring-2 focus:ring-blue-500
//                 focus:border-transparent
//                 ${errors.confirmPassword && "border-red-500"}
//                 `}
//                 />


//               {errors.confirmPassword && (
//                 <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
//               )}
//             </div>

//             <button 
//             className="bg-blue-500 rounded-md
//              w-full text-white font-bold py-2 shadow
//              hover:bg-blue-700
//              ">
//               Register
//               </button>

//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

const Register = () => {
  const actionLogin = useEcomStore((state) => state.actionLogin);
  const navigator   = useNavigate();

  const [form, setForm] = useState({
    email: "", password: "", confirmPassword: ""
  });

  const handleOnchange = (e) => {
    // console.log (e.target.name , e.target.value)
    //  console.log (e);
    setForm({
      ...form, [e.target.name]: e.target.value
    })
  }

  const roleRedirect =  (role) => {
    if (role === "admin") {
      navigator("/admin")
    } else if (role === "user") {
      navigator("/Shop")
    } else { navigator("/Login") }
  }

  const handleSubmit = async(e) => {
    e.preventDefault() ;
    console.log ("event is: ",e);
    if (form.password !== form.confirmPassword  ) {
      
      return  toast.error("Password is not match !!"); 
      // return alert ("Password mis match !!" )
    }
      //  console.log (form);
    try { 
      const res = await axios.post( "https://ecom2026-api.vercel.app/api/register",form) 
      
      if (res.status == 201) {
        const res2 = await actionLogin(form);
         console.log ("res2",res2);
        roleRedirect( res2.data.payload.role) ;
        toast.success(`Success Welcome !! :: ${res2.data.payload.email}    `);
      }
      
      // toast.success(res.data); 
      console.log (res);
    } catch (err) {  
        const errMsg= err.response?.data?.message ;
        toast.error(errMsg); 
        console.log (err);
    }

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200" >
      <div className="w-full shadow-md bg-white p-8 max-w-md rounded">
        <h1 className="text-2xl text-center my-4 font-bold">Register</h1>

        <form   onSubmit={handleSubmit}  >
          <div className="space-y-4">
            <div>
              <input onChange={handleOnchange} type="Email" name="email"
              placeholder="Email" className={`border w-full px-3 py-2 rounded
              focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:border-transparent `}
              />

            </div>

            <div>
              <input onChange={handleOnchange}  name="password"
                placeholder="Password" type="password" // type="password"
                className={`border w-full px-3 py-2 rounded
                focus:outline-none focus:ring-2 focus:ring-blue-500
                focus:border-transparent  `}
              />
            </div>

            <div>
              <input onChange={handleOnchange}  name="confirmPassword"
                placeholder="Confirm Password" type="password" // type="password"
                className={`border w-full px-3 py-2 rounded
                focus:outline-none focus:ring-2 focus:ring-blue-500
                focus:border-transparent             
                `}
              />

            </div>

            <button 
              className="bg-blue-500 rounded-md w-full text-white font-bold py-2 shadow
               hover:bg-blue-700 ">
              Register
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Register


