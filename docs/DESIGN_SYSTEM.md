# Sistema de diseno

## Direccion

El lenguaje visual combina estudio digital editorial con una malla de senales
tecnicas. La malla es el gesto memorable del hero; el resto de la interfaz es
precisa, silenciosa y legible.

## Tokens

| Token            | Claro     | Oscuro    |
| ---------------- | --------- | --------- |
| Fondo            | `#F5F2ED` | `#111111` |
| Superficie       | `#FFFFFF` | `#222222` |
| Texto            | `#151515` | `#F1EDE5` |
| Texto secundario | `#666666` | `#A3A3A3` |
| Acento           | `#E95525` | `#FF6B35` |
| Linea            | `#D6D0C7` | `#353535` |

- Titulos: Space Grotesk, peso 500-600.
- Interfaz y parrafos: Inter, peso 400-500.
- Metadatos tecnicos: JetBrains Mono.
- Radio pequeno y jerarquico; no usar tarjetas redondeadas por defecto.
- El naranja se reserva para acciones, estados y detalles de navegacion.

## Movimiento

- Reveal corto por opacidad y transform.
- Hover basado en transform y color, nunca en cambios que desplacen el layout.
- La malla se anima solo con CSS y se detiene con `prefers-reduced-motion`.
- No hay intro obligatoria ni animacion bloqueante.

## Accesibilidad

- Focus visible en todos los controles.
- Skip link en el layout publico.
- Contraste AA en ambos temas.
- Navegacion mobile con boton etiquetado y cierre con Escape.
- Estados vacios explican la siguiente accion.
