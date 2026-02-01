import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [page, setPage] = useState("login"); // login | register

  // 🔐 Dashboard priority
  if (isAuth) {
    return <Dashboard setIsAuth={setIsAuth} />;
  }

  if (page === "login") {
    return <Login setIsAuth={setIsAuth} setShowLogin={setPage} />;
  }

  if (page === "register") {
    return <Register setShowLogin={setPage} />;
  }

  // fallback (safety)
  return <Login setIsAuth={setIsAuth} setShowLogin={setPage} />;
}

export default App;
