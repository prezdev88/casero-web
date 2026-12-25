# Corrección de bugs

1. Antes de modificar la implementación, escribe una prueba nueva e independiente en Playwright por cada comportamiento defectuoso, que reproduzca el problema desde la interfaz. Si hay dos bugs, añade dos pruebas nuevas; adaptar una prueba existente no cuenta como añadir una.
2. Ejecuta cada prueba nueva contra el código anterior y comprueba que falla por el comportamiento reportado.
3. Implementa la corrección y vuelve a ejecutar las mismas pruebas hasta que pasen. Actualiza las pruebas existentes cuyas expectativas hayan cambiado.
4. Ejecuta la suite completa de Playwright e informa cuántas pruebas fallaron antes de la corrección, cuántas pasaron después y el resultado de la suite completa.
5. Al terminar cada corrección, explica brevemente por qué ocurría el bug y entrega un mensaje de commit en inglés siguiendo Conventional Commits.
