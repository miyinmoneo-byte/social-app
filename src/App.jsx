import { BrowserRouter ,Routes, Route} from "react-router";
import Home from "./Pages/Home";
import Navbar from "./Component/Navbar";
import { PostProvider } from "./context/PostContext";
import Login from "./Pages/Login";
import { AuthProvider } from "./context/AuthContext";
import DetailPost from "./Pages/DetailPost";
import SavePost from "./Pages/savePost";
import CreatePost from "./Pages/CreatePost";
import EditPost from "./Pages/EditPost";
import ProtectRouter from "./Component/ProtectRouter";
function App() {

  return (
    <>
<AuthProvider>
   <PostProvider>
     <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
    <Route path="/posts/:id" element= {< DetailPost/>} />
   <Route path="/save" element={
      <ProtectRouter>
    <SavePost/>
    </ProtectRouter>}  />
   <Route path="/create" element={
     <ProtectRouter>
    <CreatePost/>
    </ProtectRouter>}/>
   <Route path="/edit-posts/:id" element={
    <ProtectRouter>
    <EditPost/>
   </ProtectRouter>}   />
    </Routes>
    </BrowserRouter>
 </PostProvider>
</AuthProvider>
    </>
  )
}

export default App;
