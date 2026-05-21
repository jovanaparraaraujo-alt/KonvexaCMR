import { FaUsers, FaChartBar, FaPhone } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";
import { FaChartPie } from "react-icons/fa";
import axios from "axios";

function DashboardLayout({ children }) {

  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      icon: <FaChartBar />,
      path: "/dashboard"
    },
   {
  name: "Clientes",
  icon: <FaUsers />,
  path: "/clientes"
  },
    {
      name: "Gestiones",
      icon: <FaPhone />,
      path: "/gestiones"
    },
    {
  name: "Usuarios",
  icon: <FaUserShield />,
  path: "/usuarios"
},
{
  name: "Reportes",
  icon: <FaChartPie />,
  path: "/reportes"
}
  ];

  return (

    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <aside className="w-[250px] bg-slate-900 text-white p-5">

        <h1 className="text-2xl font-bold mb-10">
          Konvexa Soluciones
        </h1>

        <nav className="flex flex-col gap-2">

          {menu.map((item) => {

            const active = location.pathname === item.path;

            return (

              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 p-3 rounded-xl transition ${
                  active ? "bg-slate-700" : "hover:bg-slate-800"
                }`}
              >

                {item.icon}
                {item.name}

              </button>

            );

          })}

        </nav>

       <button
  onClick={async () => {

    const usuario = JSON.parse(
      localStorage.getItem("usuario")
    );

    try {

      await axios.put(
        `http://localhost:5000/api/usuarios/desconectar/${usuario.id}`
      );

    } catch (error) {

      console.log(error);

    }

    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    window.location.href = "/";

  }}
  className="mt-10 bg-slate-800 p-3 rounded-xl hover:bg-slate-700 transition w-full"
>

  Cerrar sesión

</button>

      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 p-8 bg-slate-100">

        {children}

      </main>

    </div>
  );
}

export default DashboardLayout;