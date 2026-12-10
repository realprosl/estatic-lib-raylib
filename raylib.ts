// raylib para Estatic: ventana, dibujo 2D, teclado y ratón (v0.1).
//
//   import { initWindow, windowShouldClose, beginDrawing, endDrawing, clearBackground, drawText, closeWindow, RAYWHITE, BLACK } from "raylib/raylib";
//   initWindow(800, 450, "Hola");
//   while (!windowShouldClose()) { beginDrawing(); clearBackground(RAYWHITE); drawText("Hola", 20, 20, 30, BLACK); endDrawing(); }
//   closeWindow();
//
// Necesita raylib instalado en el sistema y pkg-config (Arch: `pacman -S raylib`;
// Debian/Ubuntu: `apt install libraylib-dev` o raylib desde su web).

@include("ets_raylib.hpp")

// --- Ventana
@cpp_native("estatic_raylib::initWindow") function native_initWindow(width: number, height: number, title: string): void;
@cpp_native("estatic_raylib::closeWindow") function native_closeWindow(): void;
@cpp_native("estatic_raylib::windowShouldClose") function native_windowShouldClose(): boolean;
@cpp_native("estatic_raylib::isWindowReady") function native_isWindowReady(): boolean;
@cpp_native("estatic_raylib::setWindowTitle") function native_setWindowTitle(title: string): void;
@cpp_native("estatic_raylib::setTargetFPS") function native_setTargetFPS(fps: number): void;
@cpp_native("estatic_raylib::toggleFullscreen") function native_toggleFullscreen(): void;
@cpp_native("estatic_raylib::screenWidth") function native_screenWidth(): number;
@cpp_native("estatic_raylib::screenHeight") function native_screenHeight(): number;
// Abre la ventana. Llámala antes de dibujar.
export function initWindow(width: number, height: number, title: string): void { native_initWindow(width, height, title); }
// Cierra la ventana.
export function closeWindow(): void { native_closeWindow(); }
// true al cerrar la ventana o pulsar Esc.
export function windowShouldClose(): boolean { return native_windowShouldClose(); }
export function isWindowReady(): boolean { return native_isWindowReady(); }
export function setWindowTitle(title: string): void { native_setWindowTitle(title); }
// Limita los fotogramas por segundo.
export function setTargetFPS(fps: number): void { native_setTargetFPS(fps); }
export function toggleFullscreen(): void { native_toggleFullscreen(); }
export function screenWidth(): number { return native_screenWidth(); }
export function screenHeight(): number { return native_screenHeight(); }

// --- Tiempo
@cpp_native("estatic_raylib::frameTime") function native_frameTime(): number;
@cpp_native("estatic_raylib::elapsedTime") function native_elapsedTime(): number;
@cpp_native("estatic_raylib::currentFPS") function native_currentFPS(): number;
// Segundos del último fotograma.
export function frameTime(): number { return native_frameTime(); }
// Segundos desde que se abrió la ventana.
export function elapsedTime(): number { return native_elapsedTime(); }
export function currentFPS(): number { return native_currentFPS(); }

// --- Dibujo (los colores son 0xRRGGBBAA; ver rgba y las constantes)
@cpp_native("estatic_raylib::beginDrawing") function native_beginDrawing(): void;
@cpp_native("estatic_raylib::endDrawing") function native_endDrawing(): void;
@cpp_native("estatic_raylib::clearBackground") function native_clearBackground(color: number): void;
@cpp_native("estatic_raylib::drawText") function native_drawText(text: string, x: number, y: number, size: number, color: number): void;
@cpp_native("estatic_raylib::measureText") function native_measureText(text: string, size: number): number;
@cpp_native("estatic_raylib::drawFPS") function native_drawFPS(x: number, y: number): void;
@cpp_native("estatic_raylib::drawPixel") function native_drawPixel(x: number, y: number, color: number): void;
@cpp_native("estatic_raylib::drawLine") function native_drawLine(x1: number, y1: number, x2: number, y2: number, color: number): void;
@cpp_native("estatic_raylib::drawRectangle") function native_drawRectangle(x: number, y: number, width: number, height: number, color: number): void;
@cpp_native("estatic_raylib::drawRectangleLines") function native_drawRectangleLines(x: number, y: number, width: number, height: number, color: number): void;
@cpp_native("estatic_raylib::drawCircle") function native_drawCircle(x: number, y: number, radius: number, color: number): void;
@cpp_native("estatic_raylib::drawCircleLines") function native_drawCircleLines(x: number, y: number, radius: number, color: number): void;
@cpp_native("estatic_raylib::drawTriangle") function native_drawTriangle(x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, color: number): void;
export function beginDrawing(): void { native_beginDrawing(); }
export function endDrawing(): void { native_endDrawing(); }
export function clearBackground(color: number): void { native_clearBackground(color); }
export function drawText(text: string, x: number, y: number, size: number, color: number): void { native_drawText(text, x, y, size, color); }
// Ancho en píxeles.
export function measureText(text: string, size: number): number { return native_measureText(text, size); }
export function drawFPS(x: number, y: number): void { native_drawFPS(x, y); }
export function drawPixel(x: number, y: number, color: number): void { native_drawPixel(x, y, color); }
export function drawLine(x1: number, y1: number, x2: number, y2: number, color: number): void { native_drawLine(x1, y1, x2, y2, color); }
export function drawRectangle(x: number, y: number, width: number, height: number, color: number): void { native_drawRectangle(x, y, width, height, color); }
export function drawRectangleLines(x: number, y: number, width: number, height: number, color: number): void { native_drawRectangleLines(x, y, width, height, color); }
export function drawCircle(x: number, y: number, radius: number, color: number): void { native_drawCircle(x, y, radius, color); }
export function drawCircleLines(x: number, y: number, radius: number, color: number): void { native_drawCircleLines(x, y, radius, color); }
export function drawTriangle(x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, color: number): void { native_drawTriangle(x1, y1, x2, y2, x3, y3, color); }

// --- Teclado y ratón (códigos de tecla y botón: ver las constantes KEY_* y MOUSE_*)
@cpp_native("estatic_raylib::isKeyDown") function native_isKeyDown(key: number): boolean;
@cpp_native("estatic_raylib::isKeyPressed") function native_isKeyPressed(key: number): boolean;
@cpp_native("estatic_raylib::isKeyReleased") function native_isKeyReleased(key: number): boolean;
@cpp_native("estatic_raylib::isMouseButtonDown") function native_isMouseButtonDown(button: number): boolean;
@cpp_native("estatic_raylib::isMouseButtonPressed") function native_isMouseButtonPressed(button: number): boolean;
@cpp_native("estatic_raylib::isMouseButtonReleased") function native_isMouseButtonReleased(button: number): boolean;
@cpp_native("estatic_raylib::mouseX") function native_mouseX(): number;
@cpp_native("estatic_raylib::mouseY") function native_mouseY(): number;
@cpp_native("estatic_raylib::mouseWheelMove") function native_mouseWheelMove(): number;
export function isKeyDown(key: number): boolean { return native_isKeyDown(key); }
// true solo en el fotograma en que se pulsa.
export function isKeyPressed(key: number): boolean { return native_isKeyPressed(key); }
export function isKeyReleased(key: number): boolean { return native_isKeyReleased(key); }
export function isMouseButtonDown(button: number): boolean { return native_isMouseButtonDown(button); }
export function isMouseButtonPressed(button: number): boolean { return native_isMouseButtonPressed(button); }
export function isMouseButtonReleased(button: number): boolean { return native_isMouseButtonReleased(button); }
export function mouseX(): number { return native_mouseX(); }
export function mouseY(): number { return native_mouseY(); }
export function mouseWheelMove(): number { return native_mouseWheelMove(); }

// --- Colores: number 0xRRGGBBAA
// Empaqueta r, g, b, a (0–255) en un color.
export function rgba(r: number, g: number, b: number, a: number): number { return r * 16777216 + g * 65536 + b * 256 + a; }
export const BLACK: number = 0x000000ff;
export const WHITE: number = 0xffffffff;
export const RAYWHITE: number = 0xf5f5f5ff;
export const LIGHTGRAY: number = 0xc8c8c8ff;
export const GRAY: number = 0x828282ff;
export const DARKGRAY: number = 0x505050ff;
export const RED: number = 0xe62937ff;
export const ORANGE: number = 0xffa100ff;
export const YELLOW: number = 0xfdf900ff;
export const GREEN: number = 0x00e430ff;
export const SKYBLUE: number = 0x66bfffff;
export const BLUE: number = 0x0079f1ff;
export const PURPLE: number = 0xc87affff;
export const MAROON: number = 0xbe2137ff;

// --- Teclas (GLFW) y botones del ratón
export const KEY_SPACE: number = 32;
export const KEY_ESCAPE: number = 256;
export const KEY_ENTER: number = 257;
export const KEY_RIGHT: number = 262;
export const KEY_LEFT: number = 263;
export const KEY_DOWN: number = 264;
export const KEY_UP: number = 265;
export const KEY_A: number = 65;
export const KEY_D: number = 68;
export const KEY_S: number = 83;
export const KEY_W: number = 87;
export const MOUSE_LEFT: number = 0;
export const MOUSE_RIGHT: number = 1;
export const MOUSE_MIDDLE: number = 2;
