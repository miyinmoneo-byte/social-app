import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { usePost } from "../context/PostContext";

function EditPost(){
 const [post,setpost] =  useState({ title:"",body:"" });

 const navigate      =useNavigate();

 const {loadPosts}  = usePost();
   const{id} = useParams();

 const [loading,setLoading]    =  useState(false);


 useEffect (()=>{
        async function fetchPost(){
         try{
                setLoading(true);
      const res =await fetch(
        `https://api.codewiththura.com/api/posts/${id}`,
    );
     const data =await res.json();
     setpost(data);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }

    }

    fetchPost();

},[id])

 function handleOnchange(e){
    const{name,value}=e.target;

    setpost((prev)=>({...prev,[name]:value,}))
 }

async   function handleSumit(e){
    e.preventDefault();

    try{
const res =await fetch(`https://api.codewiththura.com/api/posts/${id}` ,
             { method:"PUT",
             headers:{
            "Content-Type":"application/json", },
             body:JSON.stringify(post),},

);
const newPost =await res.json();
 await loadPosts();
navigate("/");

console.log(newPost);
    }catch(err){
       console.log(err)
    }

}

if(loading){
    return <>
    <p>Loading ...</p>
    </>
}

    return (
        <>
        <div 
         className="border border-gray-200  rounded-lg max-w-xl mx-auto my-4 p-6">
       
        <h1 
        className="text-2xl mb-4">
        Edite Post</h1>
      
        <form className="space-y-4" onSubmit={handleSumit}>
           
            <label 
            className="text-sm mb-1 
            block" >
            Post Title</label>
           
            <input
            value={post.title}
             className="w-full border
              border-gray-200 rounded-mb p-3 text-sm" 
             type="text" 
             name="title" 
             onChange={handleOnchange}/>

            <label            
             className="text-sm mb-1 
            block">
             Post Content</label>
          
            <textarea
            value={post.body}
             className="w-full border
              border-gray-200 rounded-mb p-3 
              text-sm" 
              name="body" 
              onChange={handleOnchange}></textarea>
           
            <button 
            className="bg-blue-600 text-white
             px-4 py-2 text-sm
             hover:bg-blue-700" 
            type="submit">
                Edite Post</button>
        </form>
        </div>
        </>
    )
}

export default  EditPost;