const axios = require("axios");

exports.obtenerClima = async (req, res) => {
    try {
        const ciudad = req.query.ciudad;

        if (!ciudad) {
            return res.status(400).json({
                mensaje: "Debe proporcionar una ciudad"
            });
        }

        // Buscar coordenadas de la ciudad
        const respuesta = await axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            {
                params: {
                    name: ciudad,
                    count: 1,
                    language: "es",
                    format: "json"
                },
                timeout: 15000
            }
        );

        if (!respuesta.data.results ||
            respuesta.data.results.length === 0) {
            return res.status(404).json({
                mensaje: "Ciudad no encontrada"
            });
        }

        const lugar = respuesta.data.results[0];
        const lat = lugar.latitude;
        const lon = lugar.longitude;

        // Consultar temperatura actual
        const clima = await axios.get(
            "https://api.open-meteo.com/v1/forecast",
            {
                params: {
                    latitude: lat,
                    longitude: lon,
                    current: "temperature_2m"
                },
                timeout: 15000
            }
        );

        return res.json({
            ciudad: lugar.name,
            temperatura: clima.data.current.temperature_2m
        });

    }   catch (error) {
    console.error("ERROR CLIMA:", {
        mensaje: error.message,
        url: error.config?.url,
        parametros: error.config?.params,
        status: error.response?.status,
        respuesta: error.response?.data
    });

    return res.status(500).json({
        mensaje: "Error de conexión con la API del clima",
        detalle: error.response?.data || error.message,
        status: error.response?.status || null
    });
}}
