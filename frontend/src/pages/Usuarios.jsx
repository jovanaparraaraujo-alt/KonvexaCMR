import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";
import CambiarPassword from "../components/CambiarPassword";


<th className="p-4 text-left">
  Estado
</th>


function Usuarios() {

  const [mostrarPassword, setMostrarPassword] = useState(false);

  const [usuarioPassword, setUsuarioPassword] = useState(null);

  const [usuarios, setUsuarios] = useState([]);

  const obtenerUsuarios = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/usuarios"
    );

    setUsuarios(res.data);

  };

  useEffect(() => {

    obtenerUsuarios();

  }, []);

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        Usuarios
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Nombre
              </th>

              <th className="p-4 text-left">
                Correo
              </th>

              <th className="p-4 text-left">
                Rol
              </th>

              <th className="p-4 text-left">
                Acciones
              </th>

            </tr>

          </thead>

          <tbody>

            {usuarios.map((usuario) => (

              <tr
                key={usuario.id}
                className="border-b"
              >

                <td className="p-4">
                  {usuario.nombre}
                </td>

                <td className="p-4">
                  {usuario.correo}
                </td>

                <td className="p-4">

                  <span className="bg-slate-200 px-3 py-1 rounded-full text-sm">

                    {usuario.rol}

                  </span>

                </td>

                <td className="p-4">

                  <button
                    onClick={() => {

                      setUsuarioPassword(usuario);

                      setMostrarPassword(true);

                    }}
                    className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700"
                  >

                    Contraseña

                  </button>

                  <td className="p-4">

  {usuario.conectado ? (

    <span className="text-green-600 font-semibold">

      🟢 Conectado

    </span>

  ) : (

    <span className="text-slate-500">

      ⚪ Desconectado

    </span>

  )}

</td>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {mostrarPassword && (

        <CambiarPassword
          usuario={usuarioPassword}
          cerrarModal={() => setMostrarPassword(false)}
          obtenerUsuarios={obtenerUsuarios}
        />

      )}

    </DashboardLayout>

  );
}

export default Usuarios;