import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import ApplyForm from "./components/ApplyForm";
import DisplayHealthCoach from "./components/DisplayHealthCoach";

function App() {
  return (
    <Router>
      <Navbar />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<ApplyForm />} />
          <Route path="/getAllCoaches" element={<DisplayHealthCoach />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
