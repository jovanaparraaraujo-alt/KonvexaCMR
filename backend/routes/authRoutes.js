import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { correo, password } = req.body;

    // Buscar usuario
    const { data: usuarios, error } = await supabase
      .from("usuarios")
      .select("*")
      .eq("correo", correo);

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    if (usuarios.length === 0) {
      return res.status(404).json({
        error: "Usuario no encontrado"
      });
    }

    const usuario = usuarios[0];

    // Comparar contraseña
    const validPassword = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!validPassword) {
      return res.status(401).json({
        error: "Contraseña incorrecta"
      });
    }

    // Crear token
    const token = jwt.sign(
      {
        id: usuario.id,
        rol: usuario.rol
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "8h"
      }
    );

    // Respuesta
    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        rol: usuario.rol
      }
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

export default router;