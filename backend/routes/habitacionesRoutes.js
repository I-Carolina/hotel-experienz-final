const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    obtenerHabitaciones,
    crearHabitacion,
    actualizarHabitacion,
    eliminarHabitacion
} = require("../controllers/habitacionesController");

const admin =
require("../middleware/admin");

router.get("/", obtenerHabitaciones);

router.post("/", auth, admin,  crearHabitacion);

router.put("/:id", auth, admin, actualizarHabitacion);

router.delete("/:id", auth, admin, eliminarHabitacion);

module.exports = router;