import { BrowserRouter ,Routes, Route} from "react-router";
import Home from "./Pages/Home";
import Navbar from "./Component/Navbar";
import { PostProvider } from "./context/PostContext";
function App() {

  return (
    <>
 <PostProvider>
     <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home/>} />
    </Routes>
    </BrowserRouter>
 </PostProvider>
    </>
  )
}

export default App
