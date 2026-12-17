import { useEffect, useState } from "react";
import { useParams } from "react-router"
import PostCard from "../Component/PostCard";
import CommentSeection from "../Component/CommentSeection";

function DetailPost(){
    
 const {id} =  useParams();
 const [post,setpost]   =useState(null);
   const[loading,setLoading]=useState(false);
 useEffect(()=>{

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
    },[id]);

    console.log(post);
    if(loading){
        return<>
        <h2>....Loading</h2>
        </>
    }
    if(!post){
        return(
            <>
            <h2>No Post</h2>
            </>
        )
    }

return(
    <>
    <div className="max-w-3xl mx-auto 
    p-4">
        <PostCard 
         id={post.id}
         title={post.title}
         author={post.author.name}
         description={post.body}
         imgUrl={post.imageUrl}
         likeCount={post.likesCount}
         showDetailLink={false}
         initialisSave={post.isSaved}
          />
          <CommentSeection  postId={post.id} />
 </div>
    </>
)
}           
export default  DetailPost;