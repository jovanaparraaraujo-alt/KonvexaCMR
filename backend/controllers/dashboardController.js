import supabase from "../config/supabase.js";

// DASHBOARD STATS
export const getDashboard = async (req, res) => {
  try {
    
    // CLIENTES
    const { data: clientes } = await supabase
      .from("clientes")
      .select("*");

    // GESTIONES
    const { data: gestiones } = await supabase
      .from("gestiones")
      .select("*");

    // TOTAL DEUDA
    const totalDeuda = clientes.reduce(
      (sum, c) => sum + Number(c.monto_deuda || 0),
      0
    );

    // PROMESAS DE PAGO
    const promesas = gestiones.filter(
      g => g.promesa_pago === true
    ).length;

    // PAGOS REALIZADOS
    const pagos = gestiones.filter(
      g => g.resultado === "Pago realizado"
    ).length;

    res.json({
      totalClientes: clientes.length,
      totalDeuda,
      totalGestiones: gestiones.length,
      promesasPago: promesas,
      pagosRealizados: pagos
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};