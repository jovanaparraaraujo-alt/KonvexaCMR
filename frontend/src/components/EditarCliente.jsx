import { useState } from "react";
import axios from "axios";

function EditarCliente({
  cliente,
  cerrarModal,
  obtenerClientes
}) {

  const [formData, setFormData] = useState({
    nombre: cliente.nombre,
    telefono: cliente.telefono,
    direccion: cliente.direccion,
    correo: cliente.correo,
    monto_deuda: cliente.monto_deuda,
    fecha_limite: cliente.fecha_limite,
    estado: cliente.estado,
    observaciones: cliente.observaciones
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const editarCliente = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:5000/api/clientes/${cliente.id}`,
        formData
      );

      obtenerClientes();

      cerrarModal();

    } catch (error) {

      console.log(error);

      alert("Error actualizando cliente");

    }
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-8 rounded-2xl w-[500px]">

        <h2 className="text-2xl font-bold mb-6">
          Editar Cliente
        </h2>

        <form
          onSubmit={editarCliente}
          className="flex flex-col gap-4"
        >

          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="number"
            name="monto_deuda"
            value={formData.monto_deuda}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <select
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          >

            <option value="pendiente">
              Pendiente
            </option>

            <option value="promesa_pago">
              Promesa pago
            </option>

            <option value="pagado">
              Pagado
            </option>

          </select>

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-slate-900 text-white flex-1 py-3 rounded-xl"
            >
              Guardar cambios
            </button>

            <button
              type="button"
              onClick={cerrarModal}
              className="bg-gray-200 flex-1 py-3 rounded-xl"
            >
              Cancelar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditarCliente;