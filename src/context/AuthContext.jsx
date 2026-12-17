import { Children, useState } from "react";
import { createContext, useContext } from "react";

 const AuthContext=createContext(null)

 export function AuthProvider({children}){
 const[user,setuser] = useState(()=>{
 const saveUser= localStorage.getItem("user");
 return saveUser?JSON.parse(saveUser):null;
 });

const[token,settoken] =useState(()=>{
 const token= localStorage.getItem("token");
 return token?token:null;
 });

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

  localStorage.setItem("user",JSON.stringify(user));
  localStorage.setItem("token",token)
  return user;

}

async  function logout (){
   try  {const response= await fetch("https://api.codewiththura.com/api/auth/logout",{
        method:"POST",
       
    });


  const result=  await response.json();
  console.log(result);}catch(err){
    console.error(err)
  }finally{
      setuser(null);
  settoken(null);

  localStorage.removeItem("user");
  localStorage.removeItem("token")


  }
}


   const value={user,login,token,isAuthenticated,Authenticated:Boolean(user),logout};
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