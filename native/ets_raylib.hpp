// Frontera C++ de la librería raylib: tipos de ETS (double, std::string, bool)
// sobre la API C de raylib (system raylib, vía pkg-config). Solo cabecera.
// Los colores viajan como un number 0xRRGGBBAA.
#pragma once
#include <string>
#include <cmath>
#include <raylib.h>

namespace estatic_raylib {
inline Color color(double packed) {
    const unsigned value = static_cast<unsigned>(packed);
    return Color{ static_cast<unsigned char>(value >> 24), static_cast<unsigned char>(value >> 16),
                  static_cast<unsigned char>(value >> 8), static_cast<unsigned char>(value) };
}
inline int whole(double value) { return static_cast<int>(std::lround(value)); }

// Ventana
inline void initWindow(double width, double height, const std::string& title) { InitWindow(whole(width), whole(height), title.c_str()); }
inline void closeWindow() { CloseWindow(); }
inline bool windowShouldClose() { return WindowShouldClose(); }
inline bool isWindowReady() { return IsWindowReady(); }
inline void setWindowTitle(const std::string& title) { SetWindowTitle(title.c_str()); }
inline void setTargetFPS(double fps) { SetTargetFPS(whole(fps)); }
inline void toggleFullscreen() { ToggleFullscreen(); }
inline double screenWidth() { return GetScreenWidth(); }
inline double screenHeight() { return GetScreenHeight(); }

// Tiempo
inline double frameTime() { return GetFrameTime(); }
inline double elapsedTime() { return GetTime(); }
inline double currentFPS() { return GetFPS(); }

// Dibujo
inline void beginDrawing() { BeginDrawing(); }
inline void endDrawing() { EndDrawing(); }
inline void clearBackground(double c) { ClearBackground(color(c)); }
inline void drawText(const std::string& text, double x, double y, double size, double c) { DrawText(text.c_str(), whole(x), whole(y), whole(size), color(c)); }
inline double measureText(const std::string& text, double size) { return MeasureText(text.c_str(), whole(size)); }
inline void drawFPS(double x, double y) { DrawFPS(whole(x), whole(y)); }
inline void drawPixel(double x, double y, double c) { DrawPixel(whole(x), whole(y), color(c)); }
inline void drawLine(double x1, double y1, double x2, double y2, double c) { DrawLine(whole(x1), whole(y1), whole(x2), whole(y2), color(c)); }
inline void drawRectangle(double x, double y, double w, double h, double c) { DrawRectangle(whole(x), whole(y), whole(w), whole(h), color(c)); }
inline void drawRectangleLines(double x, double y, double w, double h, double c) { DrawRectangleLines(whole(x), whole(y), whole(w), whole(h), color(c)); }
inline void drawCircle(double x, double y, double radius, double c) { DrawCircle(whole(x), whole(y), static_cast<float>(radius), color(c)); }
inline void drawCircleLines(double x, double y, double radius, double c) { DrawCircleLines(whole(x), whole(y), static_cast<float>(radius), color(c)); }
inline void drawTriangle(double x1, double y1, double x2, double y2, double x3, double y3, double c) {
    DrawTriangle(Vector2{static_cast<float>(x1), static_cast<float>(y1)}, Vector2{static_cast<float>(x2), static_cast<float>(y2)}, Vector2{static_cast<float>(x3), static_cast<float>(y3)}, color(c));
}

// Teclado y ratón
inline bool isKeyDown(double key) { return IsKeyDown(whole(key)); }
inline bool isKeyPressed(double key) { return IsKeyPressed(whole(key)); }
inline bool isKeyReleased(double key) { return IsKeyReleased(whole(key)); }
inline bool isMouseButtonDown(double button) { return IsMouseButtonDown(whole(button)); }
inline bool isMouseButtonPressed(double button) { return IsMouseButtonPressed(whole(button)); }
inline bool isMouseButtonReleased(double button) { return IsMouseButtonReleased(whole(button)); }
inline double mouseX() { return GetMouseX(); }
inline double mouseY() { return GetMouseY(); }
inline double mouseWheelMove() { return GetMouseWheelMove(); }
}
