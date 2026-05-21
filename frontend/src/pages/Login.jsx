import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          correo,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "usuario",
        JSON.stringify(res.data.usuario)
      );

      navigate("/clientes");
      
    } catch (error) {

      alert("Credenciales incorrectas");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <form
        onSubmit={iniciarSesion}
        className="bg-white p-10 rounded-3xl shadow-xl w-[400px]"
      >

        <h1 className="text-3xl font-bold mb-8 text-center text-slate-800">

          Konvexa Soluciones

        </h1>

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full p-4 border rounded-xl mb-4"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 border rounded-xl mb-6"
        />

        <button
          className="w-full bg-slate-900 text-white py-4 rounded-xl hover:bg-slate-700 transition"
        >

          Iniciar sesión

        </button>

      </form>

    </div>
  );
}

export default Login;