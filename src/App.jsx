//hooks & || 3rd party code
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";

//component impots
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";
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

  function openSignInModal() {
    setActiveModal("signIn");
  }

  //all modals are set to close in one convenient function
  function closeAllModals() {
    setActiveModal("");
  }

  //app execution
  return (
    <BrowserRouter>
      <div className="App">
        <Header currentUser={null} openSignInModal={openSignInModal} />
        <Routes>
          <Route path="/" element={<Main />} />
        </Routes>
        <Footer />
        <LoginModal
          isOpen={activeModal === "signIn"}
          closeAllModals={closeAllModals}
          altOpen={openSignUpModal}
          activeModal={activeModal}
        />
        <RegisterModal
          isOpen={activeModal === "signUp"}
          closeAllModals={closeAllModals}
          altOpen={openSignInModal}
          activeModal={activeModal}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
