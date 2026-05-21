import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";

function Reportes() {

  const [reporte, setReporte] = useState([]);

  const obtenerReporte = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/reportes/ejecutivos"
      );

      setReporte(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    obtenerReporte();

  }, []);

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8 text-slate-800">

        Reportes Ejecutivos

      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

       {reporte.map((usuario, index) => (

          <div
            key={usuario.nombre}
            className="bg-white rounded-2xl shadow p-6"
          >

            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center justify-between">

                
            <span>

  {usuario.nombre}

</span>

<span className="bg-slate-900 text-white text-sm px-3 py-1 rounded-full">

  #{index + 1}

</span>

            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Rol
                </span>

                <span className="font-semibold">
                  {usuario.rol}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Gestiones
                </span>

                <span className="font-semibold">
                  {usuario.total_gestiones}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Promesas
                </span>

                <span className="font-semibold">
                  {usuario.promesas_pago}
                </span>

                <div className="flex justify-between">

  <span className="text-slate-500">
    Recuperado
  </span>

  <span className="font-semibold text-green-600">

    ${usuario.monto_recuperado}

  </span>

</div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </DashboardLayout>

  );
}

export default Reportes;