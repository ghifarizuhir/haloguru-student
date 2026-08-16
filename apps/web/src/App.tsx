import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { RequireAuth } from "./components/auth/RequireAuth";
import { Login } from "./pages/Login";
import { Beranda } from "./pages/Beranda";
import { MateriPage } from "./pages/MateriPage";
import { BahanPage } from "./pages/BahanPage";
import { AsesmenPage } from "./pages/AsesmenPage";
import { MasteryPage } from "./pages/MasteryPage";
import { SobatPage } from "./pages/SobatPage";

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
        <Route
          path="/materi/:id"
          element={
            <RequireAuth>
              <MateriPage />
            </RequireAuth>
          }
        />
        <Route
          path="/materi/:id/bahan/:bahanId"
          element={
            <RequireAuth>
              <BahanPage />
            </RequireAuth>
          }
        />
        <Route
          path="/asesmen/:materiId"
          element={
            <RequireAuth>
              <AsesmenPage />
            </RequireAuth>
          }
        />
        <Route
          path="/mastery"
          element={
            <RequireAuth>
              <MasteryPage />
            </RequireAuth>
          }
        />
        <Route
          path="/sobat"
          element={
            <RequireAuth>
              <SobatPage />
            </RequireAuth>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
