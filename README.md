# raylib

Binding de [raylib](https://www.raylib.com) para el dialecto [Estatic](https://github.com/realprosl/estatic_ts):
ventana, dibujo 2D, teclado y ratón (v0.1).

## Instalar

```sh
etsc install https://github.com/realprosl/estatic-lib-raylib
```

Necesita raylib y `pkg-config` en el sistema: Arch `sudo pacman -S raylib pkgconf`;
Debian/Ubuntu `sudo apt install pkg-config libraylib-dev` (o raylib desde su web).

## Usar

```ts
import { initWindow, closeWindow, windowShouldClose, beginDrawing, endDrawing, clearBackground, drawText, RAYWHITE, BLACK } from "raylib/raylib";

initWindow(800, 450, "Hola");
while (!windowShouldClose()) {
  beginDrawing();
  clearBackground(RAYWHITE);
  drawText("Hola", 20, 20, 30, BLACK);
  endDrawing();
}
closeWindow();
```

- Los colores son un `number` `0xRRGGBBAA`: usa las constantes (`RED`, `RAYWHITE`…) o `rgba(r, g, b, a)`.
- Teclas y ratón: constantes `KEY_*` y `MOUSE_*`.
- Incluido: ventana (`initWindow`, `setTargetFPS`…), tiempo (`frameTime`, `elapsedTime`), dibujo (`drawText`, `drawRectangle`, `drawCircle`, `drawLine`, `drawTriangle`…), teclado y ratón. Audio, texturas y 3D, para próximas versiones.
- Su C++ es solo cabecera (`native/ets_raylib.hpp`) y se enlaza con raylib vía pkg-config solo si importas el módulo.

Ejemplo: [`examples/hello`](./examples/hello) (`cd examples/hello && etsc run`).

## Publicar una versión

```sh
git tag v0.1.0 && git push --tags
```
