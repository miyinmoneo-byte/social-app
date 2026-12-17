import PostCard from "../Component/PostCard";
import { usePost } from "../context/PostContext";

function Home(){
 const {post} = usePost();
 console.log(post)
    return (
        <>
        <div className="max-w-3xl mx-auto p-4  ">
            <div className="mb-4">
                 <h1 className=" test-lg test-gray-500 ">Recent Posts</h1>

            </div>
            {
                post.map((posts)=>{  
                                 return  <PostCard 
                                 key={posts.id}
                                 id={posts.id}
                    title={posts.title}
                     description={posts.body}
                     imgUrl={posts.imageUrl}
                     author={posts.author.name}
                     likeCount={posts.likesCount}
                     showDetailLink={true}
                     initialisSave={posts.isSaved}/>
                }   )
            }
        </div>
        </>
    )
}
export default Home;