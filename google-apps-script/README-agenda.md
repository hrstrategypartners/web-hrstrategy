# Agenda de la bio: que cada reserva te llegue por Gmail

1. Entrá a [sheets.google.com](https://sheets.google.com) con tu Gmail y creá una planilla en blanco llamada "HRSP · Agenda Evaluamos tu caso".
2. Menú **Extensiones → Apps Script**. Borrá todo lo que hay en `Code.gs`, pegá el contenido de `agenda.gs` y guardá.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: vos. Quién tiene acceso: **Cualquier persona**. Implementar y aceptar los permisos.
4. Copiá la URL que termina en `/exec` y pegala en `public/agenda.html`, en `endpoint:` dentro de `CONFIG`.

Desde ahí, cada reserva queda como fila en la primera hoja de la planilla y llega un aviso a hrstrategypartners2.0@gmail.com. Además la persona puede confirmar por WhatsApp como hasta ahora.

Estado: conectada el 10/12/2026 y probada con una reserva real (fila y mail recibidos).
