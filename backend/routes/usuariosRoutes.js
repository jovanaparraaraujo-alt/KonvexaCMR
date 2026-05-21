import express from "express";

import {
  obtenerUsuarios,
  crearUsuario,
  editarUsuario,
  eliminarUsuario,
  cambiarPassword,
  desconectarUsuario
} from "../controllers/usuariosController.js";

const router = express.Router();

router.get("/", obtenerUsuarios);
router.post("/", crearUsuario);
router.put("/:id", editarUsuario);
router.delete("/:id", eliminarUsuario);
router.put("/:id/password", cambiarPassword);
router.put("/desconectar/:id", desconectarUsuario);

export default router;