const db = require("../config/db");

exports.obtenerHabitaciones = (req, res) => {
    db.query(
        "SELECT * FROM habitaciones",
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json(result);
        }
    );
};

exports.crearHabitacion = (req, res) => {
    const {
        nombre,
        precio,
        descripcion
    } = req.body;
    if(
        !nombre ||
        !precio ||
        !descripcion
    ){
        return res.status(400).json({
            mensaje:
            "Todos los campos son obligatorios"
        });
    }
    db.query(
        "INSERT INTO habitaciones(nombre,precio,descripcion) VALUES(?,?,?)",
        [nombre, precio, descripcion],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({
                mensaje: "Habitación creada"
            });
        }
    );
};

exports.actualizarHabitacion = (req, res) => {
    const id = req.params.id;
    const {
        nombre,
        precio,
        descripcion
    } = req.body;
    db.query(
        "UPDATE habitaciones SET nombre=?, precio=?, descripcion=? WHERE id=?",
        [nombre, precio, descripcion, id],
        (err) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({
                mensaje: "Habitación actualizada"
            });
        }
    );
};

exports.eliminarHabitacion = (req, res) => {
    const id = req.params.id;
    db.query(
        "DELETE FROM habitaciones WHERE id=?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({
                mensaje: "Habitación eliminada"
            });
        }
    );
};