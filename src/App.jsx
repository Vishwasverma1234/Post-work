import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./HomePage.jsx";
import JobSharePage from "./work.jsx";
import JobsharePage from "./jobsharePage.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Chat from "./pages/chat.jsx";
import Community from "./pages/community.jsx";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/community" element={<Community />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/works" element={<JobSharePage />} />
      <Route path="/sharejob" element={<JobsharePage />} />
    </Routes>
  );
}

export default App;
