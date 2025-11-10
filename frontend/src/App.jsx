import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SessionPlayer from "./pages/SessionPlayer";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/session/:unique_id" element={<SessionPlayer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;