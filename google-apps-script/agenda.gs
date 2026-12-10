// HRSP · Agenda "Evaluamos tu caso" → planilla + aviso por Gmail
const AVISO = "hrstrategypartners2.0@gmail.com";
const COLS = ["Fecha de registro","Llamada (día y hora)","Nombre","WhatsApp","Personas en la empresa","Qué busca","Inversión","Estado"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) { sh.appendRow(COLS); sh.setFrozenRows(1); }
    const a = (JSON.parse(e.postData.contents) || {}).agenda || {};
    const t = v => { v = String(v == null ? "" : v); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    const datos = [a.llamada, a.nombre, a.whatsapp, a.personas, a.busca, a.inversion];
    sh.appendRow([new Date()].concat(datos.map((v, i) => i === 2 ? "'" + String(v || "") : t(v))).concat(["Nuevo"]));
    MailApp.sendEmail(AVISO, "Nueva llamada agendada: " + a.nombre,
      COLS.slice(1, 7).map((c, i) => c + ": " + datos[i]).join("\n") +
      "\n\nPlanilla: " + SpreadsheetApp.getActiveSpreadsheet().getUrl());
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
