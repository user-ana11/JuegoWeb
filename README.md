# Gato Bahía

**Gato Bahía** es un videojuego arcade 2D para navegador, creado con HTML, CSS y JavaScript vanilla. Ayuda a Luna a esquivar camiones y recoger gambas mientras recorre la costa entre Algeciras y Tarifa.

## Cómo jugar

- Pulsa **Empezar partida** para iniciar una partida de tres minutos.
- Mantén pulsada la **barra espaciadora**, **↑** o el **botón del ratón** para impulsar a Luna hacia arriba. En pantallas táctiles, mantén pulsado sobre el juego.
- Al soltar el control, la gravedad hace que Luna descienda.
- Esquiva los camiones y recoge gambas para aumentar la puntuación.
- Sobrevive hasta que termine el contador para ganar. Si Luna choca con un camión o sale de los límites de la pantalla, la partida termina.
- Al final puedes volver a jugar; la puntuación y los obstáculos se reinician.

La dificultad aumenta durante la partida: los camiones aparecen con más frecuencia, el hueco disponible se reduce y el desplazamiento se acelera. La interfaz muestra las gambas recogidas y el tiempo restante.

## Ejecutar en local

El juego utiliza módulos JavaScript, por lo que debe servirse mediante HTTP; abrir `index.html` directamente con `file://` no funciona correctamente.

Desde la carpeta del proyecto, inicia un servidor local:

```bash
python -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000) en el navegador. También puedes iniciar la tarea **Servidor local del juego** desde VS Code.

## Estructura del proyecto

- `index.html`: página, instrucciones, canvas y pantalla inicial/final.
- `styles/main.css`: presentación adaptable de la página y el juego.
- `scripts/app.js`: inicializa el juego.
- `scripts/controllers/Game.js`: ciclo de juego, estado de partida, puntuación, obstáculos y HUD.
- `scripts/controllers/InputHandler.js`: controles de teclado y puntero.
- `scripts/controllers/AudioManager.js`: música y efectos generados con Web Audio.
- `scripts/types/`: jugador, camiones, gambas y fondo.
- `data/game-config.json`: configuración descriptiva del juego.
- `resources/images/`: imagen del gato.
- `resources/audio/`: reservado para recursos de audio; actualmente el sonido se genera en el navegador.

## Detalles técnicos

- Canvas 2D de 900 × 520 píxeles, escalado para adaptarse al ancho de la pantalla.
- JavaScript nativo con módulos ES; no requiere motor de juego ni dependencias externas.
- Efectos de sonido y música sintetizados mediante la API Web Audio.
- La sesión dura tres minutos; no se guarda una clasificación entre partidas.

## Créditos

La imagen del gato se encuentra en `resources/images/cat.png`. Las gambas se representan con un emoji y el resto de elementos gráficos se dibujan en Canvas 2D.
