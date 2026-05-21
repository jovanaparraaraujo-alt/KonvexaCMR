import { useEffect, useState } from "react";
import axios from "axios";

function GestionesModal({
  cliente,
  cerrarModal
}) {
  
  const [comentario, setComentario] = useState("");
  const [resultado, setResultado] = useState("");
  const [promesaPago, setPromesaPago] = useState(false);
  const [fechaPromesa, setFechaPromesa] = useState("");
  const [proximaGestion, setProximaGestion] = useState("");
  const [montoPagado, setMontoPagado] = useState(0);
  const [gestiones, setGestiones] = useState([]);
  const [formData, setFormData] = useState({
    resultado: "",
    comentario: "",
    promesa_pago: false,
    fecha_promesa: "",
    proxima_gestion: "",
    monto_pagado: 0

  });

  const obtenerGestiones = async () => {

    try {

      const response = await axios.get(
        `http://localhost:5000/api/gestiones/${cliente.id}`
      );

      setGestiones(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    obtenerGestiones();

  }, []);

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value
    });
  };

  const crearGestion = async (e) => {

    e.preventDefault();

    try {

 const usuario = JSON.parse(
  localStorage.getItem("usuario")

);
      await axios.post(
        "http://localhost:5000/api/gestiones",
        {
          cliente_id: cliente.id,
          usuario_id: usuario.id,
          comentario: formData.comentario,
          resultado: formData.resultado,
          monto_pagado: montoPagado
        }
      );

      obtenerGestiones();

      setFormData({
        resultado: "",
        comentario: "",
        promesa_pago: false,
        fecha_promesa: "",
        proxima_gestion: "",
        monto_pagado: 0
      });

    } catch (error) {

      console.log(error);

      alert("Error creando gestión");

    }
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-[700px] rounded-2xl p-8 max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Gestiones - {cliente.nombre}
          </h2>

          <button
            onClick={cerrarModal}
            className="text-xl"
          >
            ✕
          </button>

        </div>

        <form
          onSubmit={crearGestion}
          className="flex flex-col gap-4 mb-8"
        >

          <select
            name="resultado"
            value={formData.resultado}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          >

            <option value="">
              Selecciona resultado
            </option>

            <option value="No contesta">
              No contesta
            </option>

            <option value="Promesa de pago">
              Promesa de pago
            </option>

            <option value="Negativa">
              Negativa
            </option>

            <option value="Pago realizado">
              Pago realizado
            </option>

          </select>

          <textarea
            name="comentario"
            value={formData.comentario}
            onChange={handleChange}
            placeholder="Comentario"
            className="border p-3 rounded-xl"
          />

          <label className="flex gap-2 items-center">

            <input
              type="checkbox"
              name="promesa_pago"
              checked={formData.promesa_pago}
              onChange={handleChange}
            />

            Promesa de pago

          </label>

          <input
            type="date"
            name="fecha_promesa"
            value={formData.fecha_promesa}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="date"
            name="proxima_gestion"
            value={formData.proxima_gestion}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <button
            type="submit"
            className="bg-slate-900 text-white py-3 rounded-xl"
          >

            Guardar Gestión

          </button>

<input
  type="number"
  placeholder="Monto recuperado"
  value={montoPagado}
  onChange={(e) => setMontoPagado(e.target.value)}
  className="w-full p-4 border rounded-xl"
/>
        </form>

        <div className="flex flex-col gap-4">

          {gestiones.map((gestion) => (

            <div
              key={gestion.id}
              className="border rounded-xl p-4"
            >

              <div className="flex justify-between mb-2">

                <h3 className="font-bold">
                  {gestion.resultado}
                </h3>

                <span className="text-sm text-gray-500">

                  {new Date(
                    gestion.created_at
                  ).toLocaleString()}

                </span>

              </div>

              <p className="mb-2">
                {gestion.comentario}
              </p>

              {gestion.promesa_pago && (

                <div className="text-green-600 font-semibold">

                  Promesa:
                  {" "}
                  {gestion.fecha_promesa}

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default GestionesModal;