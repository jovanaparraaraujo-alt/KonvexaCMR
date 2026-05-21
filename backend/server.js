import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import gestionesRoutes from "./routes/gestionesRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import reportesRoutes from "./routes/reportesRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas auth
app.use("/api/auth", authRoutes);

// Rutas clientes
app.use("/api/clientes", clientesRoutes);
app.use("/api/gestiones", gestionesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/reportes", reportesRoutes);

app.get("/", (req, res) => {
  res.send("CRM funcionando");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor activo en puerto ${PORT}`);
});