import supabase from "../config/supabase.js";

// CREAR GESTION
export const crearGestion = async (req, res) => {

  try {

    const {
      cliente_id,
      usuario_id,
      resultado,
      comentario,
      promesa_pago,
      fecha_promesa,
      proxima_gestion,
      monto_pagado
    } = req.body;

    const { data, error } = await supabase
      .from("gestiones")
      .insert([
        {
          cliente_id,
          usuario_id,
          resultado,
          comentario,
          promesa_pago,
          fecha_promesa,
          proxima_gestion,
          monto_pagado
        }
      ])
      .select();

    if (error) throw error;

    res.json(data);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }
};

// OBTENER GESTIONES
export const obtenerGestiones = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("gestiones")
      .select(`
        *,
        clientes(nombre),
        usuarios(nombre)
      `)
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json(data);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

// OBTENER GESTIONES POR CLIENTE
export const obtenerGestionesPorCliente = async (req, res) => { 

  if (!req.params.cliente_id) {
    return res.status(400).json({ error: "El ID del cliente es requerido" });
  }

  try {
    const { data, error } = await supabase
      .from("gestiones")
      .select(`
        *,
        clientes(nombre),
        usuarios(nombre)
      `)
      .eq("cliente_id", req.params.cliente_id)
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
