import { Children } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router";
function ProtectRouter({childrent}){
   const   {isAuthenticated} = useAuth();
   
   if(isAuthenticated)
    {return <>  {childrent} </>}else{
      return  <Navigate to={"/login"}  replace />

    }
    
}
export default ProtectRouter;