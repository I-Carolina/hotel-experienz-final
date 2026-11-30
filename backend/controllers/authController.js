const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
    console.log(req.body);
    const { usuario, password } = req.body;

    db.query(
        "SELECT * FROM usuarios WHERE usuario=?",
        [usuario],
        async (err, result) => {
            console.log("Usuario recibido:", usuario);
            console.log("Resultado SQL:", result);
            if (err) {
                return res.status(500).json(err);
            }        
            if (result.length === 0) {
                return res.status(401).json({
                    mensaje: "Usuario no existe"
                });
            }

            const usuarioDB = result[0];

            const valido = await bcrypt.compare(
                password,
                usuarioDB.password
            );

            if (!valido) {
                return res.status(401).json({
                    mensaje: "Contraseña incorrecta"
                });
            }

            const token = jwt.sign(
                {
                id: usuarioDB.id,
                usuario: usuarioDB.usuario,
                rol: usuarioDB.rol
                },
                process.env.JWT_SECRET,
                {
                expiresIn:"1h"
            });
            res.json({
                token
            });
        }
    );
};