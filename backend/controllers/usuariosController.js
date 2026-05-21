import supabase from "../config/supabase.js";
import bcrypt from "bcryptjs";

// OBTENER USUARIOS
export const obtenerUsuarios = async (req, res) => {

  const { data, error } = await supabase
    .from("usuarios")
    .select("*");

  if (error) {

    return res.status(500).json({
      error: error.message
    });

  }

  res.json(data);
};

// CREAR USUARIO
export const crearUsuario = async (req, res) => {

  try {

    const {
      nombre,
      correo,
      password,
      rol
    } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    const { error } = await supabase
      .from("usuarios")
      .insert([
        {
          nombre,
          correo,
          password: passwordHash,
          rol
        }
      ]);

    if (error) throw error;

    res.json({
      message: "Usuario creado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

// EDITAR
export const editarUsuario = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      nombre,
      correo,
      rol
    } = req.body;

    const { error } = await supabase
      .from("usuarios")
      .update({
        nombre,
        correo,
        rol
      })
      .eq("id", id);

    if (error) throw error;

    res.json({
      message: "Usuario actualizado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

// ELIMINAR
export const eliminarUsuario = async (req, res) => {

  try {

    const { id } = req.params;

    const { error } = await supabase
      .from("usuarios")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.json({
      message: "Usuario eliminado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

export const cambiarPassword = async (req, res) => {

  try {

    const { id } = req.params;

    const { password } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    const { error } = await supabase
      .from("usuarios")
      .update({
        password: passwordHash
      })
      .eq("id", id);

    if (error) throw error;

    res.json({
      message: "Contraseña actualizada"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

export const desconectarUsuario = async (req, res) => {

  try {

    const { id } = req.params;

    await supabase
      .from("usuarios")
      .update({
        conectado: false,
        ultima_actividad: new Date()
      })
      .eq("id", id);

    res.json({
      message: "Usuario desconectado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};