import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import PostFeed from "./components/PostFeed";

function App() {
  

  return (
    
      <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Navigate to="/signup" />} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/feed" element={<PostFeed />} />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;
