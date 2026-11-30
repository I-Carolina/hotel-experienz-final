const axios =
require("axios");

exports.obtenerClima =
async(req,res)=>{

try{
const ciudad =
req.query.ciudad;

if(!ciudad){
return res.status(400).json({
mensaje:
"Debe proporcionar una ciudad"
});
}

const respuesta =
await axios.get(
`https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&count=1`
);

if(
!respuesta.data.results
){
return res.status(404).json({
mensaje:
"Ciudad no encontrada"
});
}

const lat =
respuesta.data.results[0].latitude;

const lon =
respuesta.data.results[0].longitude;

const clima =
await axios.get(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
);

res.json({
ciudad,
temperatura:
clima.data.current_weather.temperature
});
}catch(error){
res.status(500).json({
mensaje:
"Error de conexión API"
});
}
};