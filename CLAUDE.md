# Corrección de bugs

1. Antes de modificar la implementación, escribe una prueba de regresión en Playwright que reproduzca el problema desde la interfaz.
2. Ejecuta esa prueba contra el código actual y comprueba que falla por el comportamiento reportado.
3. Implementa la corrección y vuelve a ejecutar la misma prueba.
4. Ejecuta la suite completa de Playwright e informa del resultado de la regresión antes y después del cambio.
5. Al terminar cada corrección, explica brevemente por qué ocurría el bug y entrega un mensaje de commit en inglés siguiendo Conventional Commits.
