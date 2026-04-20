import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Currency from "./pages/Currency";
import Post from "./pages/Post";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ActivityLog from "./pages/Activity";

function AppContent() {
  const location = useLocation();
  
  // Define which paths should NOT show the navbar
  const noNavbarPaths = ["/", "/signup"];

  return (
    <>
      {/*  Only show Navbar if the current path is NOT in our list */}
      {!noNavbarPaths.includes(location.pathname) && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/currency" element={<Currency />} />
        <Route path="/post" element={<Post />} />
         <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/activity" element={<ActivityLog />} />
          
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;