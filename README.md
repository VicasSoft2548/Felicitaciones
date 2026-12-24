# SYNERGIA S.A. · Navidad 2027

Proyecto web modular, sin dependencias externas ni instalación.

## Cómo abrir
1. Extrae la carpeta completa.
2. Abre `index.html` en un navegador moderno.
3. Si el navegador bloquea módulos JavaScript al abrir archivos locales, ejecuta un servidor local desde esta carpeta:
   - Python: `python -m http.server 8000`
   - Abre `http://localhost:8000`.

## Estructura
- `index.html`: estructura y contenido.
- `css/styles.css`: todos los estilos visuales.
- `js/app.js`: punto único de inicio; aísla errores por módulo.
- `js/core`: utilidades compartidas.
- `js/effects`: efectos visuales.
- `js/features`: funciones generales.
- `js/games`: cada juego vive en su propio archivo.

## Reglas para modificar sin romper todo
- Cambia estilos en `css/styles.css`, no en los módulos JS.
- Modifica un juego únicamente en su archivo dentro de `js/games/`.
- No agregues listeners dentro de funciones que se ejecuten repetidamente, salvo que se retiren al reiniciar.
- Mantén los IDs del HTML sincronizados con los selectores del módulo.
- Cada inicializador debe tolerar que su contenedor no exista.
- Los errores de un módulo se registran en consola y no detienen los demás.
- No dupliques la inicialización en `app.js`.

## Personalización
- Mensajes: edita los textos en `index.html`.
- Fecha del contador: `js/features/countdown.js`.
- Colores: variables al inicio de `css/styles.css`.
- Preguntas y palabras: archivos individuales de cada juego.

## Nota
Esta es una reconstrucción modular funcional basada en las características identificadas del proyecto anterior. No se recuperó automáticamente un archivo fuente navideño original completo, por lo que conviene comparar el contenido final con tu versión antes de publicar.
