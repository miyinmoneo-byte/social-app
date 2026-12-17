import PostCard from "../Component/PostCard";
import { usePost } from "../context/PostContext";

function SavePost(){
 const {post,loading}  = usePost();
 const savePosts=post.filter((p)=>p.isSaved);
 if(loading) return<p>Loading...</p>;
    return (
        <>
        <div className="max-w-3xl mx-auto p-4  ">
            <div className="mb-4">
                 <h1 className=" test-lg test-gray-500 ">SAVE Posts</h1>

            </div>

{savePosts.length  == 0 && (<div className="text-center p-8 border-dashed border-gray-600">No save posts found</div>)}

            { savePosts.map((post)=>{  
     return  <PostCard 
     key={post.id}
     id={post.id}
    title={post.title}
     description={post.body}
     imgUrl={post.imageUrl}
     author={post.author.name}
     likeCount={post.likesCount}
     showDetailLink={true}
     initialisSave={post.isSaved}/>
                }   )
            }
        </div>
        </>
    )
}
export default SavePost;