import { createContext, useContext } from "react";
import { useState, useEffect } from "react";
const PostContext =createContext(null);
 export  function PostProvider({children}){

  const[post,setpost]=useState([]);
  const[loading,setLoading]=useState(true);

    async function loadPosts(){
        try{
            const res =await fetch("https://api.codewiththura.com/api/posts");
            const data =await res.json();
            setpost(data);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }
   
    useEffect(()=>{
     loadPosts();
  },[]);

const value={post,loading};

    return (
        <>
        <PostContext.Provider value={value} >
            {children}
        </PostContext.Provider>
        </>
    )
}
 export function usePost(){
    return useContext(PostContext)
}