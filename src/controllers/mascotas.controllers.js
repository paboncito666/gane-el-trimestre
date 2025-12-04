
const mascotas = [
  { id: 1, nombre: "Firulais" },
  { id: 2, nombre: "Michi" }
];


function getMascotas(req, res) {
  res.json({ message: "Lista de mascotas", data: mascotas });
}


function getMascotaById(req, res) {
  const { id } = req.params;
  const mascota = mascotas.find(m => m.id == id);

  res.json({
    message: "Mascota solicitada",
    data: mascota || null
  });
}

function createMascota(req, res) {
  res.json({
    message: "Mascota creada (demo, no se guarda)",
    body: req.body
  });
}


function deleteMascota(req, res) {
  const { id } = req.params;
  res.json({
    message: `Mascota con id ${id} eliminada (demo, no se elimina nada)`
  });
}

module.exports = {
  getMascotas,
  getMascotaById,
  createMascota,
  deleteMascota
};
