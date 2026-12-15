function PostCard({title,description,imgUrl,author,likeCount}){
    return (
    <>
    <div className="bg-white border border-grey-300 rounded-lg p-5 mb-5">
  <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-gray-500">Post by{author}</p>
          <div className="flex gap-2 text-xs">
          <button className="text-blue-600 hover:cursor-pointer hover:underline">Edit</button>
          <button className="text-red-600 hover:cursor-pointer hover:underline">Delete</button>

          </div>
  </div>
        <h2 className="text-md font-bold">{title} </h2>
    <div>
 <img src={imgUrl} className="w-full h-120 object-cover" alt="Img"/>
    </div>
   
    <p className="text-sm my-4 text-gray-900 mb-3">{description} </p>
 <div className="text-sm flex justify-between items-center py-2">
    <span className="text-sm">{likeCount}  likes</span> 
    <span className="text-sm" >View Datal</span>
    </div>
  <div className="flex justify-between items-center pt-2 text-sm">
    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Like</button>
    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Comment</button>
    <button className="py-1.5 font-medium text-center hover:cursor-pointer">Share</button>

  </div>
    </div>
    </>
    )
}
export default PostCard;