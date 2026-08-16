import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { RequireAuth } from "./components/auth/RequireAuth";
import { Login } from "./pages/Login";
import { Beranda } from "./pages/Beranda";

export function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Beranda />
            </RequireAuth>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
