import { createContext, useContext } from "react";
import { useState, useEffect } from "react";
const PostContext =createContext(null);
 export  function PostProvider({children}){

  const[post,setpost]=useState([]);
  const[loading,setLoading]=useState(true);

    async function loadPosts(){
        try{
            const res =await fetch("https://api.codewiththura.com/api/posts",);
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


   async function toggleSave(id){
            try{
            const res =await fetch(
                `https://api.codewiththura.com/api/posts/${id}/save` ,{
               method:"POST",
             headers:{"Content-Type":"application/json",}

            });
            const savePost =await res.json();
setpost((prev)=>prev.map((post)=>post.id===id?savePost:post))

        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }

   async function DeletPost(id){

     try{
const res =await fetch(`https://api.codewiththura.com/api/posts/${id}` ,
             { method:"DELETE", },

);
  const result=     await res.json();
console.log(result)
}catch(err)

   {console.log(err)}
}




const value={post,loading,toggleSave, loadPosts,DeletPost};

    return (

        <>
        <PostContext.Provider value={value} >
            {children}
        </PostContext.Provider>
        </>
    )}

 export function usePost(){
    return useContext(PostContext);


}