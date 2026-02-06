import { Routes, Route } from "react-router-dom";
import "./index.css";
// Import the new background
import HeartsBackground from "./components/HeartsBackground"; 
import { Home, Memories, Valentines, Quiz, Letter, Closing } from "./pages";

function App() {
  return (
    <>
      {/* This will render the red background everywhere */}
      <HeartsBackground />
      
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/memories" element={<Memories />} /> 
        <Route path="/Valentines" element={<Valentines />} />  
        <Route path="/letter" element={<Letter />} /> 
        <Route path="/closing" element={<Closing />} />
      </Routes>
    </>
  );
}

export default App;