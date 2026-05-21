import supabase from "../config/supabase.js";

export const obtenerReporteEjecutivos = async (req, res) => {

  try {

    // traer usuarios
    const { data: usuarios, error: errorUsuarios } =
      await supabase
        .from("usuarios")
        .select("*");

    if (errorUsuarios) throw errorUsuarios;

    // traer gestiones
    const { data: gestiones, error: errorGestiones } =
      await supabase
        .from("gestiones")
        .select("*");

    if (errorGestiones) throw errorGestiones;

    // crear reporte
    const reporte = usuarios.map((usuario) => {

      const gestionesUsuario = gestiones.filter(
        (g) => g.usuario_id === usuario.id
      );

      const promesas = gestionesUsuario.filter(
        (g) => g.promesa_pago === true
      );

      const recuperado = gestionesUsuario.reduce(
  (total, g) =>
    total + Number(g.monto_pagado || 0),
  0
);

      return {

        nombre: usuario.nombre,
        rol: usuario.rol,
        total_gestiones: gestionesUsuario.length,
        promesas_pago: promesas.length,
        monto_recuperado: recuperado

      };

    });

reporte.sort(
  (a, b) =>
    b.total_gestiones - a.total_gestiones
);

    res.json(reporte);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};