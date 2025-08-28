import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EventDetail from "./pages/EventDetail";
import MyPage from "./pages/MyPage";
import EventForm from "./components/EventForm"; // ← components からインポート


const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/create-event" element={<EventForm />} /> {/* 追加 */}
      </Routes>
    </Router>
  );
};

export default App;

