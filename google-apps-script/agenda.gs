// HRSP · Planilla de reservas e inscripciones
// - Agenda "Evaluamos tu caso" → primera hoja + aviso por Gmail
// - Masterclass gratuita → hoja "Masterclass" (sin aviso por mail)
//   Cupo de CUPO personas por clase: la página pregunta acá (doGet) y,
//   si la fecha está completa, cierra el formulario hasta el día siguiente a la clase.
const CUPO = 100;
const AVISO = "hrstrategypartners2.0@gmail.com";
const COLS = ["Fecha de registro","Llamada (día y hora)","Nombre","WhatsApp","Personas en la empresa","Qué busca","Inversión","Estado"];
const COLS_MC = ["Fecha de registro","Clase","Nombre","WhatsApp","Personas en el equipo","Canal"];

// Cuántos inscriptos tiene una clase (columna "Clase" de la hoja Masterclass).
function doGet(e) {
  const clase = String((e && e.parameter && e.parameter.cupo) || "");
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Masterclass");
  let n = 0;
  if (sh && sh.getLastRow() > 1) {
    n = sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues().filter(r => String(r[0]) === clase).length;
  }
  return ContentService
    .createTextOutput(JSON.stringify({ clase: clase, inscriptos: n, cupo: CUPO }))
    .setMimeType(ContentService.MimeType.JSON);
}

const t = v => { v = String(v == null ? "" : v); return /^[=+\-@]/.test(v) ? "'" + v : v; };

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const body = JSON.parse(e.postData.contents) || {};

    if (body.masterclass) {
      const m = body.masterclass;
      const sh = ss.getSheetByName("Masterclass") || ss.insertSheet("Masterclass");
      if (sh.getLastRow() === 0) { sh.appendRow(COLS_MC); sh.setFrozenRows(1); }
      sh.appendRow([new Date(), t(m.clase), t(m.nombre), "'" + String(m.whatsapp || ""), t(m.personas), t(m.canal)]);
      return ContentService.createTextOutput("ok");
    }

    const a = body.agenda || {};
    const sh = ss.getSheets()[0];
    if (sh.getLastRow() === 0) { sh.appendRow(COLS); sh.setFrozenRows(1); }
    const datos = [a.llamada, a.nombre, a.whatsapp, a.personas, a.busca, a.inversion];
    sh.appendRow([new Date()].concat(datos.map((v, i) => i === 2 ? "'" + String(v || "") : t(v))).concat(["Nuevo"]));
    MailApp.sendEmail(AVISO, "Nueva llamada agendada: " + a.nombre,
      COLS.slice(1, 7).map((c, i) => c + ": " + datos[i]).join("\n") +
      "\n\nPlanilla: " + ss.getUrl());
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
