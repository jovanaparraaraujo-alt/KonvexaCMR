import express from "express";

import {
  obtenerReporteEjecutivos
} from "../controllers/reportesController.js";

const router = express.Router();

router.get(
  "/ejecutivos",
  obtenerReporteEjecutivos
);

export default router;