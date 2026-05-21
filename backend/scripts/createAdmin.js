import supabase from "../config/supabase.js";
import bcrypt from "bcryptjs";

const crearAdmin = async () => {

  const passwordHash = await bcrypt.hash("admin123", 10);

  const { error } = await supabase
    .from("usuarios")
    .insert([
      {
        nombre: "Administrador",
        correo: "admin@crm.com",
        password: passwordHash,
        rol: "admin"
      }
    ]);

  if (error) {
    console.log(error.message);
  } else {
    console.log("✅ Admin creado");
  }
};

crearAdmin();