import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header/Header";
import Main from "./components/Main/Main";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header></Header>
      <Routes>
        <Route path="/" element={<Main></Main>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
