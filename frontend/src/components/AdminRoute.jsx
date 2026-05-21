import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  if (!usuario) {

    return <Navigate to="/" />;

  }

  if (usuario.rol !== "admin") {

    return <Navigate to="/clientes" />;

  }

  return children;
}

export default AdminRoute;