export const permisos = {

  admin: {
    clientes: { crear: true, editar: true, eliminar: true, ver: true },
    usuarios: { crear: true, editar: true, eliminar: true, ver: true },
    gestiones: { crear: true, ver: true }
  },

  supervisor: {
    clientes: { crear: true, editar: true, eliminar: false, ver: true },
    usuarios: { crear: false, editar: false, eliminar: false, ver: true }, // 👈 CAMBIO IMPORTANTE
    gestiones: { crear: true, ver: true }
  },

  ejecutivo: {
    clientes: { crear: false, editar: false, eliminar: false, ver: true },
    usuarios: { crear: false, editar: false, eliminar: false, ver: true }, // 👈 AHORA SÍ PUEDE VER
    gestiones: { crear: true, ver: true }
  }

};

export const puede = (rol, modulo, accion) => {
  return permisos?.[rol]?.[modulo]?.[accion] || false;
};