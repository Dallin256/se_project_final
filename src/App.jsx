//hooks & || 3rd party code
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";

//component impots
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import LoginModal from "./components/LoginModal";
import Footer from "./components/Footer/Footer";

//styling import(s)
import "./App.css";
import "./components/user-modal.css";

function App() {
  const [activeModal, setActiveModal] = useState(""); //modal state set up

  //modal opening functions
  function openSignUpModal() {
    setActiveModal("signUp");
  }

  //app execution
  return (
    <BrowserRouter>
      <div className="App">
        <Header currentUser={null} openSignUpModal={openSignUpModal} />
        <Routes>
          <Route path="/" element={<Main />} />
        </Routes>
        <Footer />
        <div className="user-modal" />
      </div>
    </BrowserRouter>
  );
}

export default App;
