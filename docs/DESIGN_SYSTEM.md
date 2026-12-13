# Sistema de diseno

## Direccion

"Archivo de un ronin": estetica japonesa oscura y cinematografica. La portada
muestra un campo de susuki con niebla y luz difusa
(`public/assets/img/hero/`), atravesado por rafagas de viento y hojas
animadas; el resto de la interfaz es un archivo editorial sobrio y legible.
Sin kanjis decorativos, citas ni elementos de videojuego.

## Tokens

| Token                  | Claro (papel) | Oscuro (por defecto) |
| ---------------------- | ------------- | -------------------- |
| Fondo                  | `#F2EEE7`     | `#111214`            |
| Superficie             | `#FBF8F3`     | `#1A1C20`            |
| Texto                  | `#111214`     | `#F2EEE7`            |
| Texto secundario       | `#5C574F`     | `#A8A39A`            |
| Bermellon (relleno)    | `#A93D33`     | `#B74439`            |
| Bermellon (texto/foco) | `#9C362C`     | `#D9705F`            |
| Linea                  | `#D6CFC3`     | `#2C2E33`            |

- Titulos: Instrument Serif 400 (normal e italica).
- Interfaz y parrafos: Inter, peso 400-600.
- Metadatos tecnicos: JetBrains Mono.
- Radio minimo; nada de tarjetas redondeadas por defecto.
- El bermellon se reserva para acciones, foco de teclado y detalles puntuales.
- `.frontend-ink` fuerza la paleta oscura en un bloque (hero y header sobre el hero).

## Movimiento

- Reveal corto por opacidad y transform.
- Hover basado en transform y color, nunca en cambios que desplacen el layout.
- La imagen del hero entra con una opacidad leve; la niebla, el viento y las hojas se mueven lento y se detienen u ocultan con `prefers-reduced-motion`.
- No hay intro obligatoria ni animacion bloqueante.

## Accesibilidad

- Focus visible en todos los controles.
- Skip link en el layout publico.
- Contraste AA en ambos temas.
- Navegacion mobile con boton etiquetado y cierre con Escape.
- Estados vacios explican la siguiente accion.
