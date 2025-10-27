import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import UserProfile from "./pages/UserProfile";
import { UserProvider } from "./context/UserContext"; // <-- ADD THIS LINE

function App() {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </UserProvider>
  );
}

export default App;