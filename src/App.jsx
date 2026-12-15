import { BrowserRouter ,Routes, Route} from "react-router";
import Home from "./Pages/Home";
import Navbar from "./Component/Navbar";
import { PostProvider } from "./context/PostContext";
import Login from "./Pages/Login";
import { AuthProvider } from "./context/AuthContext";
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
    </Routes>
    </BrowserRouter>
 </PostProvider>
</AuthProvider>
    </>
  )
}

export default App
