import express from "express";
import supabase from "../config/supabase.js";
import multer from "multer";
import xlsx from "xlsx";

const storage = multer.memoryStorage();
const upload = multer({
  dest: "uploads/"
});

const router = express.Router();


// OBTENER CLIENTES
router.get("/", async (req, res) => {

  const { data, error } = await supabase
    .from("clientes")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    return res.status(500).json({
      error: error.message
    });
  }

  res.json(data);
});


// CREAR CLIENTE
router.post("/", async (req, res) => {

  const {
    nombre,
    telefono,
    direccion,
    correo,
    monto_deuda,
    fecha_limite,
    estado,
    observaciones
  } = req.body;

  const { data, error } = await supabase
    .from("clientes")
    .insert([
      {
        nombre,
        telefono,
        direccion,
        correo,
        monto_deuda,
        fecha_limite,
        estado,
        observaciones
      }
    ])
    .select();

  if (error) {
    return res.status(500).json({
      error: error.message
    });
  }

  res.json(data);
});


// EDITAR CLIENTE
router.put("/:id", async (req, res) => {

  const { id } = req.params;

  const {
    nombre,
    telefono,
    direccion,
    correo,
    monto_deuda,
    fecha_limite,
    estado,
    observaciones
  } = req.body;

  const { data, error } = await supabase
    .from("clientes")
    .update({
      nombre,
      telefono,
      direccion,
      correo,
      monto_deuda,
      fecha_limite,
      estado,
      observaciones
    })
    .eq("id", id)
    .select();

  if (error) {
    return res.status(500).json({
      error: error.message
    });
  }

  res.json(data);
});


// ELIMINAR CLIENTE
router.delete("/:id", async (req, res) => {

  const { id } = req.params;

  const { error } = await supabase
    .from("clientes")
    .delete()
    .eq("id", id);

  if (error) {
    return res.status(500).json({
      error: error.message
    });
  }

  res.json({
    mensaje: "Cliente eliminado"
  });
});
 router.post(
  "/importar",
  upload.single("file"),
  async (req, res) => {

    try {

      const file = req.file;

      if (!file) {
        return res.status(400).json({
          error: "No archivo"
        });
      }

      // LEER EXCEL
      const workbook = xlsx.readFile(file.path);

      const sheetName = workbook.SheetNames[0];

      const sheet = workbook.Sheets[sheetName];

      const data = xlsx.utils.sheet_to_json(sheet);

      // TRANSFORMAR
      const clientes = data.map((c) => ({
        nombre: c.nombre,
        telefono: c.telefono,
        direccion: c.direccion,
        correo: c.correo,
        monto_deuda: c.monto_deuda,
        fecha_limite: c.fecha_limite,
        estado: "pendiente"
      }));

      // INSERTAR
      const { error } = await supabase
        .from("clientes")
        .insert(clientes);

      if (error) throw error;

      res.json({
        message: "Clientes importados correctamente"
      });

    } catch (error) {

      res.status(500).json({
        error: error.message
      });

    }

  }
);

export default router;