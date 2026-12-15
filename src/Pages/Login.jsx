import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

function Login(){
  const {login} = useAuth();
 const  navigate= useNavigate();

 const[email,setemail] =  useState("");
 const [password,setpassword] =useState("");
async function handleSumit(e){
  e.preventDefault();
try {  const user= await  login(email,password);
    navigate("/");
    console.log(user);
}catch(err)
{console.error(err);};
}
    return(
        <>
        <div className="max-w-md mx-auto my-19 p-6">
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-sm text-gray-500 mb-6">Log in to your account</p>
      
        <form className="space-y-4" onSubmit={handleSumit}>
            <label>Email Adress</label>
            <input  type="email"
           
             placeholder="excamplemiyi@gmail.com" 
              value={email}
            onChange={(e)=>{setemail(e.target.value)}}
             className="w-full border border-gray-300 rounded-md text-sm p-3"/>
           
            <label>Password</label>
             <input  type="password"
             
             placeholder="********" 
             value={password}
             onChange={(e)=>{setpassword(e.target.value)}}
             className="w-full border border-gray-300 rounded-md text-sm p-3"/>

            <button type="sumit"
             className="w-full bg-blue-600 text-white py-2.5 text-sm cursor-pointer">Login</button>
        </form>
               </div>
        </>
    )
}
export  default Login;