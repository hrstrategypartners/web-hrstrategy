/**
 * Agenda "Evaluamos tu caso" (link de la bio).
 * Recibe cada reserva de public/agenda.html, la guarda en la hoja "Agenda"
 * de esta planilla y te manda un correo a la cuenta de Gmail que publica el script.
 * Pasos: ver google-apps-script/README-agenda.md
 */
function doPost(e) {
  var d = JSON.parse(e.postData.contents).agenda || {};
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Agenda') || ss.insertSheet('Agenda');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Recibido', 'Llamada', 'Nombre', 'WhatsApp', 'Personas', 'Busca', 'Inversión']);
  }
  sh.appendRow([new Date(), d.llamada, d.nombre, d.whatsapp, d.personas, d.busca, d.inversion]);
  MailApp.sendEmail(
    Session.getEffectiveUser().getEmail(),
    'Nueva llamada agendada: ' + d.nombre + ' (' + d.llamada + ')',
    'Llamada: ' + d.llamada + '\nNombre: ' + d.nombre + '\nWhatsApp: ' + d.whatsapp +
    '\nPersonas en la empresa: ' + d.personas + '\nBusca: ' + d.busca + '\nInversión: ' + d.inversion
  );
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
