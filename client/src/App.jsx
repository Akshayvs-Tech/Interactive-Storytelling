import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import StartStory from "./components/StartStory";

function App() {
  return (
    <Router>
      <div className="w-full">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/start-story" element={<StartStory />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
