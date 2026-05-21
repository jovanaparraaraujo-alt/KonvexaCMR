import { useState } from "react";
import axios from "axios";

function CambiarPassword({

  usuario,
  cerrarModal,
  obtenerUsuarios

}) {

  const [password, setPassword] = useState("");

  const guardar = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        `http://localhost:5000/api/usuarios/${usuario.id}/password`,
        {
          password
        }

      );

      alert("Contraseña actualizada");

      cerrarModal();

      obtenerUsuarios();

    } catch (error) {

      console.log(error);

      alert("Error");

    }

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <form
        onSubmit={guardar}
        className="bg-white p-8 rounded-3xl w-[400px]"
      >

        <h2 className="text-2xl font-bold mb-6">

          Cambiar contraseña

        </h2>

        <input
          type="password"
          placeholder="Nueva contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 border rounded-xl mb-6"
        />

        <div className="flex gap-3">

          <button
            className="flex-1 bg-slate-900 text-white py-3 rounded-xl"
          >

            Guardar

          </button>

          <button
            type="button"
            onClick={cerrarModal}
            className="flex-1 bg-slate-200 py-3 rounded-xl"
          >

            Cancelar

          </button>

        </div>

      </form>

    </div>
  );
}

export default CambiarPassword;