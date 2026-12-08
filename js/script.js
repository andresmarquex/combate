// Opciones disponibles
const opciones = ['piedra', 'papel', 'tijera', 'lagarto', 'alien'];

// Diccionario de emojis
const emojis = {
  piedra: '🪨',
  papel: '📄',
  tijera: '✂️',
  lagarto: '🦎',
  alien: '👽'
};

// Reglas del juego
const reglas = {
  piedra: ['tijera', 'lagarto'],
  papel: ['piedra', 'alien'],
  tijera: ['papel', 'lagarto'],
  lagarto: ['alien', 'papel'],
  alien: ['tijera', 'piedra']
};

// Contadores
let puntajeJugador = 0;
let puntajeComputadora = 0;
let empates = 0;
let partidas = 0;

// Referencias DOM
const btnSeleccionar = document.getElementById('btn-seleccionar');
const btnReiniciar = document.getElementById('btn-reiniciar');

const arena = document.querySelector('.arena');
const cajaJugador = document.getElementById('caja-jugador');
const cajaComputador = document.getElementById('caja-computador');
const emojiJugador = document.getElementById('emoji-jugador');
const emojiComputador = document.getElementById('emoji-computador');
const nombreJugador = document.getElementById('nombre-jugador');
const nombreComputador = document.getElementById('nombre-computador');

const pantallaCombate = document.getElementById('pantalla-combate');
const cuentaRegresiva = document.getElementById('cuenta-regresiva');

const elJugador = document.getElementById('res-jugador');
const elComputadora = document.getElementById('res-computadora');
const elGanador = document.getElementById('res-ganador');

const elPuntajeJugador = document.getElementById('puntaje-jugador');
const elPuntajeComputadora = document.getElementById('puntaje-computadora');
const elEmpates = document.getElementById('total-empates');
const elPartidas = document.getElementById('total-partidas');

// Evento de Selección y Animación
btnSeleccionar.addEventListener('click', () => {
  const radioSeleccionado = document.querySelector('input[name="opcion"]:checked');
  if (!radioSeleccionado) return;

  const seleccionJugador = radioSeleccionado.value;
  const seleccionComputadora = opciones[Math.floor(Math.random() * opciones.length)];

  // Desactivar botón durante la animación
  btnSeleccionar.disabled = true;

  // Resetear estados visuales previos
  pantallaCombate.classList.add('oculto');
  arena.classList.remove('oculto');
  cajaJugador.classList.remove('ganador', 'perdedor');
  cajaComputador.classList.remove('ganador', 'perdedor');
  
  emojiJugador.textContent = '❓';
  emojiComputador.textContent = '❓';
  nombreJugador.textContent = '-';
  nombreComputador.textContent = '-';
  elGanador.textContent = 'Procesando...';

  // Paso 1 y 2: Muestra las selecciones y nombres en las tarjetas laterales
  setTimeout(() => {
    emojiJugador.textContent = emojis[seleccionJugador];
    nombreJugador.textContent = capitalizar(seleccionJugador);

    emojiComputador.textContent = emojis[seleccionComputadora];
    nombreComputador.textContent = capitalizar(seleccionComputadora);
  }, 400);

  // Paso 3: Oculta las tarjetas y activa la pantalla negra de COMBATE con cuenta regresiva
  setTimeout(() => {
    arena.classList.add('oculto');
    pantallaCombate.classList.remove('oculto');
    
    let contador = 3;
    cuentaRegresiva.textContent = contador;

    const intervaloCuenta = setInterval(() => {
      contador--;
      if (contador > 0) {
        cuentaRegresiva.textContent = contador;
      } else {
        clearInterval(intervaloCuenta);
        
        // Ocultar pantalla negra y volver a mostrar la arena con los resultados
        pantallaCombate.classList.add('oculto');
        arena.classList.remove('oculto');

        // Procesar resultado final y estilos
        partidas++;
        let mensajeResultado = '';

        if (seleccionJugador === seleccionComputadora) {
          mensajeResultado = '¡Empate!';
          empates++;
        } else if (reglas[seleccionJugador].includes(seleccionComputadora)) {
          mensajeResultado = '¡Ganaste tú! 🎉';
          puntajeJugador++;
          cajaJugador.classList.add('ganador');
          cajaComputador.classList.add('perdedor');
        } else {
          mensajeResultado = '¡Gana la Computadora! 🤖';
          puntajeComputadora++;
          cajaComputador.classList.add('ganador');
          cajaJugador.classList.add('perdedor');
        }

        // Actualizar textos y estadísticas
        elJugador.textContent = capitalizar(seleccionJugador);
        elComputadora.textContent = capitalizar(seleccionComputadora);
        elGanador.textContent = mensajeResultado;

        elPuntajeJugador.textContent = puntajeJugador;
        elPuntajeComputadora.textContent = puntajeComputadora;
        elEmpates.textContent = empates;
        elPartidas.textContent = partidas;

        // Reactivar el botón
        btnSeleccionar.disabled = false;
      }
    }, 800);
  }, 1200);
});

// Evento Volver a jugar (Reiniciar)
btnReiniciar.addEventListener('click', () => {
  puntajeJugador = 0;
  puntajeComputadora = 0;
  empates = 0;
  partidas = 0;

  emojiJugador.textContent = '❓';
  emojiComputador.textContent = '❓';
  nombreJugador.textContent = '-';
  nombreComputador.textContent = '-';
  cajaJugador.classList.remove('ganador', 'perdedor');
  cajaComputador.classList.remove('ganador', 'perdedor');
  pantallaCombate.classList.add('oculto');
  arena.classList.remove('oculto');

  elJugador.textContent = '-';
  elComputadora.textContent = '-';
  elGanador.textContent = 'Esperando jugada...';
  
  elPuntajeJugador.textContent = '0';
  elPuntajeComputadora.textContent = '0';
  elEmpates.textContent = '0';
  elPartidas.textContent = '0';
});

function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}