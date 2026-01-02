// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthLanding from "./pages/AuthLanding.jsx";
import SignUp from "./pages/SignUp.jsx";
import LogIn from "./pages/LogIn.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthLanding />} />
        <Route path="/auth" element={<AuthLanding />} />
        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/auth/login" element={<LogIn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
