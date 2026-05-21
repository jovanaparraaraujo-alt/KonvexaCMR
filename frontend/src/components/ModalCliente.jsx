import { useState } from "react";
import axios from "axios";

function ModalCliente({ cerrarModal, obtenerClientes }) {

  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    direccion: "",
    correo: "",
    monto_deuda: "",
    fecha_limite: "",
    estado: "pendiente",
    observaciones: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const crearCliente = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/clientes",
        formData
      );

      obtenerClientes();

      cerrarModal();

    } catch (error) {

      console.log(error);

      alert("Error creando cliente");

    }
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-8 rounded-2xl w-[500px] max-h-[90vh] overflow-y-auto">

        <h2 className="text-2xl font-bold mb-6">
          Nuevo Cliente
        </h2>

        <form
          onSubmit={crearCliente}
          className="flex flex-col gap-4"
        >

          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="telefono"
            placeholder="Teléfono"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="direccion"
            placeholder="Dirección"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="email"
            name="correo"
            placeholder="Correo"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="number"
            name="monto_deuda"
            placeholder="Monto deuda"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <input
            type="date"
            name="fecha_limite"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <select
            name="estado"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          >

            <option value="pendiente">
              Pendiente
            </option>

            <option value="promesa_pago">
              Promesa de pago
            </option>

            <option value="pagado">
              Pagado
            </option>

          </select>

          <textarea
            name="observaciones"
            placeholder="Observaciones"
            className="border p-3 rounded-xl"
            onChange={handleChange}
          />

          <div className="flex gap-3 mt-4">

            <button
              type="submit"
              className="bg-slate-900 text-white px-5 py-3 rounded-xl flex-1"
            >
              Guardar
            </button>

            <button
              type="button"
              onClick={cerrarModal}
              className="bg-gray-200 px-5 py-3 rounded-xl flex-1"
            >
              Cancelar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ModalCliente;