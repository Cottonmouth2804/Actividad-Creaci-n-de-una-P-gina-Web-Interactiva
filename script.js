// Seleccionamos los botones por su ID (asegúrate de que coincidan con el html
const botonPrueba = document.getElementById('btnPrueba'); // El de Agendar Prueba
const botonModoPista = document.getElementById('btnModoPista'); // El de cambiar color

//Función que muestra un mensaje de alert
botonPrueba.addEventListener('click', () => {
    alert('¡SOLICITUD DE PRUEBA DE MANEJO!\n\n' +
        'Has iniciado el proceso para domar una Ninja. ' +
        'Puedes agendar tu cita formalmente o presentarte INMEDIATAMENTE en cualquier sucursal oficial del Edomex.\n\n' +
        'REQUISITOS:\n' +
        '- Identificación oficial (INE).\n' +
        '- Licencia de motociclista vigente.\n' +
        '- Equipo de protección (Casco y guantes).');
});

//Función que cambia de color la pagna , para el boton "Modo Pista" 
botonModoPista.addEventListener('click', () => {
    const paletaNinjaOficial = [
        '#66cc33', 
        '#1a1a1a', 
        '#e60012',
    ]

    // Seleccionamos un color al azar de ESTA lista específica
    const colorAzar = paletaNinjaOficial[Math.floor(Math.random() * paletaNinjaOficial.length)];

    // Aplicamos el color al fondo de la página
    document.body.style.backgroundColor = colorAzar;

    // Si el fondo es Verde o Blanco, ponemos el texto negro para que se lea.
    if (colorAzar === '#66cc33' || colorAzar === '#ffffff') {
        document.body.style.color = '#000000'; 
        ajustarBordesTarjetas('#000000');
    } else {
        // Si el fondo es Negro o Rojo, mantenemos el texto blanco.
        document.body.style.color = '#ffffff';
        ajustarBordesTarjetas('#66cc33'); 
    }

    console.log('Modo Pista KRT - Nuevo Color: ' + colorAzar);
});

// Función para que los bordes de las tarjetas no se pierdan
function ajustarBordesTarjetas(color) {
    const tarjetas = document.querySelectorAll('.tarjeta-modelo');
    tarjetas.forEach(tarjeta => {
        tarjeta.style.borderColor = color;
    });
}