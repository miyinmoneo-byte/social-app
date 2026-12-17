import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { usePost } from "../context/PostContext";
import { useAuth } from "../context/AuthContext";

function PostCard({id,title,description,imgUrl,
  author,likeCount,showDetailLink,initialisSave}){
const {isAuthenticated,user}     =useAuth();
  const[isSave,setisSave] =useState(initialisSave);

    const navigate = useNavigate();
   const {toggleSave,DeletPost,loadPosts}  = usePost();

   async  function haldSave(){
setisSave(!isSave);
await toggleSave(id);
    }

 async   function  handleDelate(){
   await DeletPost(id);
    await loadPosts();
    if(!showDetailLink){
      navigate("/");
    }
   }

    return (
    <>

   <div className="bg-white border border-grey-300 rounded-lg p-5 mb-5">
  <div className="flex justify-between items-center mb-2">
<div className="text-xs text-gray-500">Post by{author.name}</div>

{
isAuthenticated && user.id===author.id &&(<div className="flex gap-2 text-xs">
<button onClick={()=>navigate(`/edit-posts/${id}`)}
className="text-blue-600 hover:cursor-pointer hover:underline">
  Edit</button>
<button onClick={handleDelate} className="text-red-600 hover:cursor-pointer hover:underline">
  Delete</button>
</div>)
}

  </div>

        <h2 className="text-md font-bold">{title} </h2>

    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Like</button>
    <button 
     onClick={()=> navigate(`/posts/${id}`)} 
     className="py-1.5 font-medium text-center hover:cursor-pointer" >
      Comment</button>
    <button onClick={haldSave}
     className="py-1.5 font-medium text-center hover:cursor-pointer"> 
   {isSave?"Saved":"Save"}   </button>
<div>
 <img src={imgUrl} className="w-full h-120 object-cover" alt="Img"/>
  </div>
   
    <div className="text-sm my-4 text-gray-900 mb-3">{description} </div>

 <div className="text-sm flex justify-between items-center py-2">
    <span className="text-sm">{likeCount}  likes</span> 

    {showDetailLink  &&   (  <Link to={`/posts/${id}`} className="text-sm"> View Detail </Link>)}
  </div>


{isAuthenticated  && (  <div className="flex justify-between items-center pt-2 text-sm">
    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Like</button>
    <button 
     onClick={()=> navigate(`/posts/${id}`)} 
     className="py-1.5 font-medium text-center hover:cursor-pointer" >
      Comment</button>
    <button onClick={haldSave}
     className="py-1.5 font-medium text-center hover:cursor-pointer"> 
   {isSave?"Saved":"Save"}   </button>
</div>
)}


    </div>
    </>
    )
} ;
export default PostCard;