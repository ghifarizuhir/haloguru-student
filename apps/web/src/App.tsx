import { Routes, Route } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";

export function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppShell>
            <div>Beranda (TODO Task 5)</div>
          </AppShell>
        }
      />
    </Routes>
  );
}
