import { initWindow, closeWindow, windowShouldClose, setTargetFPS, beginDrawing, endDrawing, clearBackground, drawText, drawCircle, drawFPS, frameTime, isKeyDown, mouseX, mouseY, isMouseButtonPressed, KEY_LEFT, KEY_RIGHT, KEY_UP, KEY_DOWN, MOUSE_LEFT, RAYWHITE, DARKGRAY, RED, BLUE } from "raylib/raylib";

function main(): void {
  initWindow(800, 450, "Hola raylib desde Estatic");
  setTargetFPS(60);
  let x: number = 400;
  let y: number = 225;
  let clicks: number = 0;
  while (!windowShouldClose()) {
    const step: number = 300 * frameTime();
    if (isKeyDown(KEY_RIGHT)) x = x + step;
    if (isKeyDown(KEY_LEFT)) x = x - step;
    if (isKeyDown(KEY_DOWN)) y = y + step;
    if (isKeyDown(KEY_UP)) y = y - step;
    if (isMouseButtonPressed(MOUSE_LEFT)) clicks = clicks + 1;
    beginDrawing();
    clearBackground(RAYWHITE);
    drawText("Flechas: mover la bola · clic: contar", 20, 20, 20, DARKGRAY);
    drawText("clics: " + numberToString(clicks), 20, 50, 20, BLUE);
    drawCircle(x, y, 30, RED);
    drawCircle(mouseX(), mouseY(), 8, BLUE);
    drawFPS(700, 10);
    endDrawing();
  }
  closeWindow();
}
main();
