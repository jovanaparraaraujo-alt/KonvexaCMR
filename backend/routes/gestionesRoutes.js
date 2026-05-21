import express from "express";

import {
  crearGestion,
  obtenerGestiones,
  obtenerGestionesPorCliente
} from "../controllers/gestionesController.js";

const router = express.Router();

router.post("/", crearGestion);
router.get("/cliente/:cliente_id", obtenerGestionesPorCliente);

router.get("/", obtenerGestiones);

export default router;