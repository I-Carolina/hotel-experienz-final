const token = localStorage.getItem("token");

if (
    window.location.pathname.includes("index.html") &&
    !token
) {
    window.location = "login.html";
}


const API = "https://hotel-experienz-final.onrender.com/api";
let rolUsuario = "";

/* LOGIN */

function login() {


    const usuario =
        document.getElementById("usuario").value;
    const password =
        document.getElementById("password").value;
    fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usuario,
            password
        })
    })
    .then(r => r.json())
    .then(data => {
        if (data.mensaje) {
            alert(data.mensaje);
            return;
        }
        localStorage.setItem(
            "token",
            data.token
        );
        window.location =
            "index.html";
    })
    .catch(() => {
        alert(
            "Error al iniciar sesión"
        );
    });
}

/* FUNCIÒN DE ROL */

function mostrarRol() {
    const token =
        localStorage.getItem("token");
    if (!token) return;
    const payload =
        JSON.parse(
            atob(
                token.split(".")[1]
            )
        );
    rolUsuario =
        payload.rol || "usuario";
    const rol =
        document.getElementById(
            "rolUsuario"
        );
    if (rol) {
        rol.innerText =
            `Rol: ${rolUsuario}`;
    }
    if (
        rolUsuario === "usuario"
    ) {
        const admin =
            document.querySelector(
                ".admin"
            );
        if (admin) {
            admin.style.display =
                "none";
        }
    }
}

/* FUNCIONES DE CRUD */

function cargarHabitaciones() {
    fetch(`${API}/habitaciones`)
    .then(r => r.json())
    .then(data => {
        const lista =
            document.getElementById("lista");
        if (!lista) return;
        lista.innerHTML = "";
        data.forEach(h => {
            lista.innerHTML += `
            <div class="card">
                <h3>${h.nombre}</h3>
                <p>$${h.precio}</p>
                <p>${h.descripcion}</p>
                ${rolUsuario === "admin"
                ?
                `
                <button
                onclick="
                editarHabitacion(
                ${h.id},
                '${h.nombre}',
                ${h.precio},
                '${h.descripcion}'
                )">
                Editar
                </button>
                <button
                onclick="
                eliminarHabitacion(
                ${h.id}
                )">
                Eliminar
                </button>
                `
                :
                ""
                }
            </div>
            `;
        });
    });
}

function agregarHabitacion() {
    const nombre =
        document.getElementById("nombre").value;
    const precio =
        document.getElementById("precio").value;
    const descripcion =
        document.getElementById("descripcion").value;
    if (
        !nombre ||
        !precio ||
        !descripcion
    ) {
        alert(
            "Todos los campos son obligatorios"
        );
        return;
    }
    const token =
        localStorage.getItem("token");
    fetch(
        `${API}/habitaciones`,
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json",
                "Authorization":
                    token
            },
            body: JSON.stringify({
                nombre,
                precio,
                descripcion
            })
        }
    )
    .then(() => {
        alert(
            "Habitación agregada correctamente"
        );
        cargarHabitaciones();
        document.getElementById(
            "nombre"
        ).value = "";
        document.getElementById(
            "precio"
        ).value = "";
        document.getElementById(
            "descripcion"
        ).value = "";
    });
}

function eliminarHabitacion(id) {
    const confirmar =
        confirm(
            "¿Eliminar habitación?"
        );
    if (!confirmar) return;
    const token =
        localStorage.getItem("token");
    fetch(
        `${API}/habitaciones/${id}`,
        {
            method: "DELETE",
            headers: {
                Authorization:
                    token
            }
        }
    )
    .then(() => {
        alert(
            "Habitación eliminada correctamente"
        );
        cargarHabitaciones();
    });
}

function editarHabitacion(
    id,
    nombreActual,
    precioActual,
    descripcionActual
) {
    const nombre =
        prompt(
            "Nombre:",
            nombreActual
        );
    const precio =
        prompt(
            "Precio:",
            precioActual
        );
    const descripcion =
        prompt(
            "Descripción:",
            descripcionActual
        );
    if (
        !nombre ||
        !precio ||
        !descripcion
    ) return;
    const token =
        localStorage.getItem(
            "token"
        );
    fetch(
        `${API}/habitaciones/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type":
                    "application/json",
                Authorization:
                    token
            },
            body: JSON.stringify({
                nombre,
                precio,
                descripcion
            })
        }
    )
    .then(() => {
        alert(
            "Habitación actualizada"
        );
        cargarHabitaciones();
    });
}

function obtenerClima(){
    const ciudad =
        document.getElementById(
            "ciudad"
        ).value;
    if(!ciudad){
        alert(
            "Ingrese una ciudad"
        );
        return;
    }
    fetch(
        `${API}/clima?ciudad=${ciudad}`
    )
    .then(
        res=>{
            if(!res.ok){
                throw new Error();
            }
            return res.json();
        }
    )
    .then(data=>{
        document
        .getElementById("clima")
        .innerHTML =
        `
        <h3>
            ${data.ciudad}
        </h3>
        <p>
            Temperatura:
            ${data.temperatura}°C
        </p>
        `;
    })
    .catch(()=>{
        document
        .getElementById("clima")
        .innerHTML =
        `
        Ciudad no encontrada
        `;
    });
}

/* FILTRADO */

function filtrarHabitaciones(){
    const filtro =
    document
    .getElementById(
        "buscar"
    )
    .value
    .toLowerCase()
    .trim();
    const resultado =
    document
    .getElementById(
        "resultadoBusqueda"
    );
    if(!filtro){
        resultado.innerHTML =
        `
        <p>
            Ingrese un nombre
            de habitación
        </p>
        `;
        return;
    }
    fetch(
        `${API}/habitaciones`
    )
    .then(
        res=>res.json()
    )
    .then(data=>{
        const encontradas =
        data.filter(h =>
        h.nombre
        .toLowerCase()
        .includes(
            filtro
        )
        );
        if(
            encontradas.length === 0
        ){
            resultado.innerHTML =
            `
            <div class="resultado-error">
                Habitación no encontrada
            </div>
            `;
            return;
        }
        resultado.innerHTML = "";
        encontradas.forEach(h => {
            resultado.innerHTML +=
            `
            <div class="card">
                <h3>
                    ${h.nombre}
                </h3>
                <p>
                    $${h.precio}
                </p>
                <p>
                    ${h.descripcion}
                </p>
            </div>
            `;
        });
    });
}

/* CLIMA */

function cargarClima() {
    const clima =
        document.getElementById(
            "clima"
        );
    if (!clima) return;
    fetch(
        `${API}/clima`
    )
    .then(res => res.json())
    .then(data => {
        clima.innerHTML =
            `
            <h3>
            ${data.current_weather.temperature} °C
            </h3>
            `;
    })
    .catch(() => {
        clima.innerHTML =

            `
            No disponible
            `;
    });

}

/* SALIR */

function logout() {
    localStorage.removeItem(
        "token"
    );
    window.location =
        "login.html";
}

/* INICIALIZACIÓN */

mostrarRol();

cargarHabitaciones();

cargarClima();