import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";
import ModalCliente from "../components/ModalCliente";
import EditarCliente from "../components/EditarCliente";
import GestionesModal from "../components/GestionesModal";

function Clientes() {

  const [mostrarModal, setMostrarModal] = useState(false);
  const [clientes, setClientes] = useState([]);
  const [clienteEditar, setClienteEditar] = useState(null);
  const [mostrarEditar, setMostrarEditar] = useState(false);
  const [mostrarGestiones, setMostrarGestiones] = useState(false);
  const [clienteGestiones, setClienteGestiones] = useState(null);

  // OBTENER CLIENTES
  const obtenerClientes = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/clientes"
      );

      setClientes(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    obtenerClientes();

  }, []);

  const eliminarCliente = async (id) => {

  const confirmar = confirm(
    "¿Eliminar cliente?"
  );

  if (!confirmar) return;

  try {

    await axios.delete(
      `http://localhost:5000/api/clientes/${id}`
    );

    obtenerClientes();

  } catch (error) {

    console.log(error);

    alert("Error eliminando");

  }
};

const importarExcel = async (e) => {

  try {

    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    await axios.post(
      "http://localhost:5000/api/clientes/importar",
      formData
    );

    alert("Clientes importados");

    obtenerClientes();

  } catch (error) {

    console.log(error);

    alert("Error importando Excel");

  }

};

  return (

    <DashboardLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          Clientes
        </h1>

        <button
          onClick={() => setMostrarModal(true)}
          className="bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-700 transition"
        >

          + Nuevo Cliente

        </button>

<label className="bg-slate-800 text-white px-5 py-3 rounded-xl cursor-pointer hover:bg-slate-700 transition">

  Importar Excel

  <input
    type="file"
    accept=".xlsx, .csv"
    onChange={importarExcel}
    hidden
  />

</label>

      </div>

      {/* TABLA */}

      <div className="bg-white rounded-2xl shadow overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="text-left p-4">
                Nombre
              </th>

              <th className="text-left p-4">
                Teléfono
              </th>

              <th className="text-left p-4">
                Deuda
              </th>

              <th className="text-left p-4">
                Estado
              </th>

              <th className="text-left p-4">
                Acciones
              </th>

            </tr>

          </thead>

          <tbody>

            {clientes.map((cliente) => (

              <tr
                key={cliente.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4">
                  {cliente.nombre}
                </td>

                <td className="p-4">
                  {cliente.telefono}
                </td>

                <td className="p-4">
                  ${cliente.monto_deuda}
                </td>

                <td className="p-4">

                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">

                    {cliente.estado}

                  </span>

                </td>

                <td className="p-4">

<div className="flex gap-2 flex-wrap">

    <button
      onClick={() => {
        setClienteEditar(cliente);
        setMostrarEditar(true);
      }}
     className="bg-slate-700 text-white px-4 py-2 rounded-xl hover:bg-slate-600 transition"
    >

      Editar

    </button>

    <button
      onClick={() => eliminarCliente(cliente.id)}
      className="bg-red-900 text-white px-4 py-2 rounded-xl hover:bg-red-800 transition"
    >

      Eliminar

    </button>

  </div>

  <button
  onClick={() => {
    setClienteGestiones(cliente);
    setMostrarGestiones(true);
  }}
  className="bg-slate-800 text-white px-4 py-2 rounded-xl hover:bg-slate-700 transition"
>

  Gestiones

</button>

</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {mostrarModal && (

        <ModalCliente
          cerrarModal={() => setMostrarModal(false)}
          obtenerClientes={obtenerClientes}
        />

      )}

      {mostrarEditar && (

        <EditarCliente
          cliente={clienteEditar}
          cerrarModal={() => setMostrarEditar(false)}
          obtenerClientes={obtenerClientes}
        />

      )}

{mostrarGestiones && (

  <GestionesModal
    cliente={clienteGestiones}
    cerrarModal={() => setMostrarGestiones(false)}
  />

)}

    </DashboardLayout>
  );
}

export default Clientes;