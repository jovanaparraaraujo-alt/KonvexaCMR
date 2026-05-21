import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";

function Gestiones() {

  const [gestiones, setGestiones] = useState([]);

  const obtenerGestiones = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/gestiones"
      );

      setGestiones(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    obtenerGestiones();

  }, []);

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8 text-slate-800">

        Gestiones

      </h1>

      <div className="bg-white rounded-2xl shadow overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Cliente
              </th>

              <th className="p-4 text-left">
                Ejecutivo
              </th>

              <th className="p-4 text-left">
                Resultado
              </th>

              <th className="p-4 text-left">
                Comentario
              </th>

              <th className="p-4 text-left">
                Recuperado
              </th>

            </tr>

          </thead>

          <tbody>

            {gestiones.map((gestion) => (

              <tr
                key={gestion.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4">

                  {gestion.clientes?.nombre}

                </td>

                <td className="p-4">

                  {gestion.usuarios?.nombre}

                </td>

                <td className="p-4">

                  {gestion.resultado}

                </td>

                <td className="p-4">

                  {gestion.comentario}

                </td>

                <td className="p-4 text-green-600 font-semibold">

                  ${gestion.monto_pagado || 0}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  );
}

export default Gestiones;