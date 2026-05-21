import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";

function Dashboard() {

  const [data, setData] = useState(null);

  const obtenerDashboard = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/dashboard"
      );

      setData(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    obtenerDashboard();
  }, []);

  if (!data) return <p className="p-6">Cargando dashboard...</p>;

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Clientes</h2>
          <p className="text-3xl font-bold">{data.totalClientes}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Deuda Total</h2>
          <p className="text-3xl font-bold">${data.totalDeuda}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Gestiones</h2>
          <p className="text-3xl font-bold">{data.totalGestiones}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Promesas de Pago</h2>
          <p className="text-3xl font-bold text-yellow-600">
            {data.promesasPago}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Pagos Realizados</h2>
          <p className="text-3xl font-bold text-green-600">
            {data.pagosRealizados}
          </p>
        </div>

      </div>

    </DashboardLayout>

  );
}

export default Dashboard;