import { Link, useNavigate } from "react-router";

function PostCard({id,title,description,imgUrl,author,likeCount,showDetailLink}){

    const navigate = useNavigate();
    return (
    <>

   <div className="bg-white border border-grey-300 rounded-lg p-5 mb-5">
  <div className="flex justify-between items-center mb-2">
          <div className="text-xs text-gray-500">Post by{author}</div>
          <div className="flex gap-2 text-xs">
          <button className="text-blue-600 hover:cursor-pointer hover:underline">Edit</button>
          <button className="text-red-600 hover:cursor-pointer hover:underline">Delete</button>

   </div>
  </div>

        <h2 className="text-md font-bold">{title} </h2>

   <div>
 <img src={imgUrl} className="w-full h-120 object-cover" alt="Img"/>
  </div>
   
    <div className="text-sm my-4 text-gray-900 mb-3">{description} </div>
 <div className="text-sm flex justify-between items-center py-2">
    <span className="text-sm">{likeCount}  likes</span> 

    {showDetailLink  &&   (  <Link to={`/posts/${id}`} className="text-sm"> View Detail </Link>)}
  </div>

  <div className="flex justify-between items-center pt-2 text-sm">
    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Like</button>
    <button className="py-1.5 font-medium text-center hover:cursor-pointer" onClick={()=> navigate(`/posts/${id}`)}>Comment</button>
    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Share</button>
</div>

    </div>
    </>
    )
} ;
export default PostCard;