// 1. Base de datos simulada con más artículos para probar la paginación
const posts = [
    { titulo: "Control de Temperatura IoT con ESP32", descripcion: "Aprende a leer un sensor DS18B20 y enviar los datos a un servidor local mediante WebSockets.", categoria: "ESP32 & IoT", fecha: "19 Mayo, 2026" },
    { titulo: "Interrupciones por Hardware en Arduino", descripcion: "Optimiza tus programas usando ISR (Interrupt Service Routines) en lugar de saturar el bucle con delay().", categoria: "Arduino", fecha: "12 Mayo, 2026" },
    { titulo: "Diseño de Redes LAN y Subnetting", descripcion: "Guía práctica paso a paso para la división de redes IPv4 orientada a laboratorios de sistemas.", categoria: "Sistemas Informáticos", fecha: "05 Mayo, 2026" },
    { titulo: "Cálculo de Filtros Pasivos en Electrónica", descripcion: "Cómo diseñar filtros pasa-altas y pasa-bajas RC para limpiar señales analógicas antes del ADC.", categoria: "Electrónica Básica", fecha: "28 Abril, 2026" },
    { titulo: "Servidor Web Embebido en ESP32", descripcion: "Crea una interfaz HTML moderna almacenada en la memoria SPIFFS del microcontrolador para controlar relés.", categoria: "ESP32 & IoT", fecha: "15 Abril, 2026" },
    { titulo: "Configuración de Servidores Linux (Ubuntu)", descripcion: "Pasos esenciales para montar un servidor web local seguro usando Apache, MySQL y PHP desde la terminal.", categoria: "Sistemas Informáticos", fecha: "02 Abril, 2026" }
];

// 2. Variables de control de la paginación
let paginaActual = 1;
const postsPorPagina = 3;

// 3. Función principal para renderizar los posts de la página activa
function cargarPosts() {
    const contenedor = document.getElementById('contenedor-posts');
    if (!contenedor) return;

    contenedor.innerHTML = ''; // Limpiar la pantalla

    // Calcular el índice de inicio y fin para cortar el array de posts
    const inicio = (paginaActual - 1) * postsPorPagina;
    const fin = inicio + postsPorPagina;
    const postsFiltrados = posts.slice(inicio, fin);

    // Inyectar las tarjetas correspondientes
    postsFiltrados.forEach(post => {
        const tarjetaHTML = `
            <div class="col">
                <div class="card h-100 shadow-sm bg-white">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-info text-white">${post.categoria}</span>
                            <small class="text-muted">${post.fecha}</small>
                        </div>
                        <h5 class="card-title text-dark fw-bold">${post.titulo}</h5>
                        <p class="card-text text-secondary">${post.descripcion}</p>
                    </div>
                    <div class="card-footer bg-transparent border-0 pb-3">
                        <button class="btn btn-sm btn-outline-dark" onclick="verDetalle('${post.titulo}')">Leer artículo <i class="bi bi-arrow-right"></i></button>
                    </div>
                </div>
            </div>
        `;
        contenedor.innerHTML += tarjetaHTML;
    });

    actualizarBotonesPaginacion();
}

// 4. Función para manejar el estado visual de los botones (Activo / Desactivado)
function actualizarBotonesPaginacion() {
    const paginas = document.querySelectorAll('.pagination .page-item');

    // Quitar la clase active de todos los números
    paginas.forEach(p => p.classList.remove('active'));

    // Marcar como activo el número correspondiente
    if (paginaActual === 1) {
        paginas[1].classList.add('active'); // El botón del '1'
    } else if (paginaActual === 2) {
        paginas[2].classList.add('active'); // El botón del '2'
    }
}

// 5. Función para cambiar de página de forma dinámica
function cambiarPagina(numeroPagina) {
    // Validar límites
    if (numeroPagina < 1 || numeroPagina > Math.ceil(posts.length / postsPorPagina)) return;

    paginaActual = numeroPagina;
    cargarPosts(); // Volver a pintar las tarjetas
}

/// 6. Vista detallada del artículo al hacer clic
function verDetalle(tituloArticulo) {
    // Si el usuario hace clic en el proyecto del ESP32
    if (tituloArticulo === "Control de Temperatura IoT con ESP32") {
        const areaContenido = document.getElementById('contenido-detallado-proyecto');

        // Inyectamos toda la información técnica, código de Arduino IDE y diseño
        areaContenido.innerHTML = `
            <span class="badge bg-info text-white mb-2">ESP32 & IoT</span>
            <h2 class="fw-bold text-dark mb-3">Control de Temperatura IoT con ESP32</h2>
            <p class="text-muted"><i class="bi bi-calendar3"></i> Publicado el 19 de Mayo, 2026</p>
            <hr>
            
            <h5>1. Introducción y Componentes</h5>
            <p>Este proyecto describe el diseño de un sistema embebido de monitoreo utilizando el microcontrolador <strong>ESP32</strong> y el sensor digital de precisión <strong>DS18B20</strong>, ideal para entornos industriales o académicos que requieran lecturas estables a través del bus OneWire.</p>
            
            <div class="bg-dark text-light p-3 rounded mb-4 font-monospace small">
                <strong>Componentes necesarios:</strong><br>
                - 1x ESP32 NodeMCU Development Board<br>
                - 1x Sensor de temperatura DS18B20 (Sumergible)<br>
                - 1x Resistencia de pull-up de 4.7kΩ<br>
                - Protoboard y cables de conexión
            </div>

            <h5>2. Diagrama de Conexión Eléctrica</h5>
            <p>La comunicación se realiza por un solo hilo (OneWire). La resistencia de pull-up de 4.7kΩ se debe conectar entre la línea de datos (Vout) y la línea de alimentación (3.3V) del ESP32 para asegurar la integridad de la señal.</p>
            
            <h5>3. Código Fuente (Arduino IDE)</h5>
            <p>A continuación se detalla el firmware configurado para levantar un servidor WebSocket local y transmitir las lecturas de temperatura en tiempo real:</p>
            
            <pre class="bg-light p-3 rounded border text-start font-monospace small text-dark"><code>#include &lt;WiFi.h&gt;
#include &lt;OneWire.h&gt;
#include &lt;DallasTemperature.h&gt;

const char* ssid = "Tu_Red_WiFi";
const char* password = "Tu_Password";

#define ONE_WIRE_BUS 4 // Pin GPIO4 conectado al DS18B20
OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

void setup() {
  Serial.begin(115200);
  sensors.begin();
  WiFi.begin(ssid, password);
  // Conexión y setup del servidor local...
}

void loop() {
  sensors.requestTemperatures(); 
  float tempC = sensors.getTempCByIndex(0);
  Serial.print("Temperatura: ");
  Serial.println(tempC);
  delay(2000); // Muestreo cada 2 segundos
}</code></pre>
        `;

        // Transición visual: Ocultamos el listado y mostramos el artículo
        document.getElementById('vista-lista').classList.add('d-none');
        document.getElementById('vista-articulo').classList.remove('d-none');

        // Desplazar la pantalla automáticamente hacia arriba para empezar a leer
        window.scrollTo(0, 0);
    } else {
        // Alerta temporal por si hacen clic en otro artículo que aún no documentamos
        alert("La documentación para '" + tituloArticulo + "' se está editando en este momento.");
    }
}

// 7. Función para volver al feed principal de artículos
function volverAlListado() {
    document.getElementById('vista-articulo').classList.add('d-none');
    document.getElementById('vista-lista').classList.remove('d-none');
    window.scrollTo(0, 0);
}