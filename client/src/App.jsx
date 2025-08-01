import React from "react";
import { Routes, Route } from "react-router-dom";
import StartStory from "./components/StartStory";
import Login from "./components/Login";

function App() {
  return (
    <div className="w-full">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/start-story" element={<StartStory />} />
        <Route path="/register" element={<div>Register Page Coming Soon</div>} />
        <Route path="/forgot-password" element={<div>Forgot Password Page Coming Soon</div>} />
      </Routes>
    </div>
  );
}

export default App;
