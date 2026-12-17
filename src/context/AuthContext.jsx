import { Children, useState } from "react";
import { createContext, useContext } from "react";

 const AuthContext=createContext(null)

 export function AuthProvider({children}){
 const[user,setuser] = useState(null);
const[token,settoken] =useState(null);

const isAuthenticated=Boolean(user);


 async function login(email,password){

   const response= await fetch("https://api.codewiththura.com/api/auth/login",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify({email,password}),
    });


  const data=  await response.json();
  if(!response){
    throw new  Error(data.message|| "Invail email or password"
    );}
  const {token,user} =data;
  setuser(user);
  settoken(token);
  return user;

}


   const value={user,login,token,isAuthenticated,Authenticated:Boolean(user)};
    return (
        <>
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>

       
        </>
    )
}
 export  function useAuth(){
   const context=  useContext(AuthContext);
   if(!context) {throw new error("useAuth must be used")}
    return context;
}