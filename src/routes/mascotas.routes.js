const { Router } = require("express");
const {
  getMascotas,
  getMascotaById,
  createMascota,
  deleteMascota
} = require("../controllers/mascotas.controllers");

const router = Router();

router.get("/", getMascotas);          
router.get("/:id", getMascotaById);    
router.post("/", createMascota);      
router.delete("/:id", deleteMascota);  

module.exports = router;
