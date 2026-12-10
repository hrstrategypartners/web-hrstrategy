# Agenda de la bio: que cada reserva te llegue por Gmail

1. Entrá a [sheets.google.com](https://sheets.google.com) con tu Gmail y creá una planilla en blanco llamada "Agenda bio HRSP".
2. Menú **Extensiones → Apps Script**. Borrá todo lo que hay en `Code.gs`, pegá el contenido de `agenda.gs` y guardá.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: vos. Quién tiene acceso: **Cualquier usuario**. Implementar y aceptar los permisos.
4. Copiá la URL que termina en `/exec` y pegala en `public/agenda.html`, en `endpoint:` dentro de `CONFIG`.

Desde ahí, cada reserva queda como fila en la hoja "Agenda" y te llega un correo. Además la persona puede confirmar por WhatsApp como hasta ahora.
