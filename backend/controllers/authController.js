import supabase from "../config/supabase.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {

  const { correo, password } = req.body;

  const { data: user, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("correo", correo)
    .single();

  if (error || !user) {
    return res.status(400).json({ error: "Usuario no encontrado" });
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    return res.status(400).json({ error: "Contraseña incorrecta" });
  }

  const token = jwt.sign(
    {
      id: user.id,
      rol: user.rol
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  await supabase
  .from("usuarios")
  .update({
    conectado: true,
    ultima_actividad: new Date()
  })
  .eq("id", user.id);

  res.json({
    token,
    usuario: {
      id: user.id,
      nombre: user.nombre,
      rol: user.rol
    }
  });
};