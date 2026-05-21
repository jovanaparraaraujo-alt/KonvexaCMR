import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Clientes from "./pages/Clientes";
import Dashboard from "./pages/Dashboard";
import Gestiones from "./pages/Gestiones";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Usuarios from "./pages/Usuarios";
import AdminRoute from "./components/AdminRoute";
import Reportes from "./pages/Reportes";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
  path="/clientes"
  element={
    <ProtectedRoute>
      <Clientes />
    </ProtectedRoute>
  }
/><Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

   <Route
  path="/gestiones"
  element={
    <ProtectedRoute>
      <Gestiones />
    </ProtectedRoute>
  }
/>

<Route
  path="/usuarios"
  element={
    <AdminRoute>
      <Usuarios />
    </AdminRoute>
  }
/>

<Route
  path="/reportes"
  element={
    <ProtectedRoute>
      <Reportes />
    </ProtectedRoute>
  }
/>

      </Routes>

    </BrowserRouter>

  );
}

export default App;