import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";


function CommentSeection ({postId}) {
  const[comments,setcomments]=  useState();
  const[Loading,setLoading] = useState(false);
  const [commentBody,setcommentBody]= useState("");
  const {isAuthenticated}    =useAuth();
    useEffect(()=>{


    async function fetchComments(){
         try{
                setLoading(true);
      const res =await fetch(
        `https://api.codewiththura.com/api/posts/${postId}/comments `,
    );
     const data =await res.json();
     setcomments(data);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }

    }

    fetchComments();


    },[postId]);

 async function handleAddComments(e){
    e.preventDefault();

    try{
const res =await fetch(`https://api.codewiththura.com/api/posts/${postId}/comments` ,
{            method:"POST",
            headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify({body:commentBody}),
},
);
const newComment =await res.json();

setcomments((prev)=>[...prev,newComment]);
setcommentBody("");
    }catch(err){
console.error(err)
    }
}



    return ( <>
    <div>
       <h2 className="text-lg  font-bold text-gray-900 mb-4">Comment</h2>

{isAuthenticated && (       <form className="space-y-3 mb-6 border-b border-gray-100 pb-6" onSubmit={handleAddComments}>
        <textarea rows={3} 
        value={commentBody}
        onChange={(e)=>{setcommentBody(e.target.value)}}
        placeholder="Write comment..."
        className="w-full border-gray-150 pb-6 rounded-md
        p-2 text-sm focus:outline-non focus:border-blue-600">
              </textarea>
        <button className="bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700" type="sumit">Sumit Comment </button>
       </form>
)}

       {
        comments &&comments.map((comment)=>(
           
            <div
            key={comment.id} className="border-b border-gray-100 pb-3  last:border-b-0">
    <div className="text-sm font-semibold text-gray-800">{comment.name}</div>
    <div className="text-sm font-semibold text-gray-800">{comment.body} </div>
</div>

        )) }
   </div>
    </> );
}

export default  CommentSeection;