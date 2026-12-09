// Sabres Production — visit log. One row per visit, updated as the visit goes on.
// Deploy: Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
const SHEET_ID = '1ngOooFZgcZsqIc2MlphlBipLk7IuZHu34yY9ueR3xx8';
const SHEET = 'Visits';
const HEAD = ['Visit ID','Started (UTC)','Seconds on site','Max scroll %','Projects opened','Videos started','Videos finished',
              'Watched reel','Contact clicks','Skipped intro','Language','Device','Screen width','Came from'];

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    const v = JSON.parse(e.postData.contents);
    // ignore anything that doesn't look like a real visit from the site
    const started = Date.parse(v.start);
    if (!/^[a-z0-9]{10,40}$/.test(String(v.sid)) || !(started > Date.now() - 2 * 864e5 && started < Date.now() + 864e5) ||
        !(num(v.seconds) >= 0 && num(v.seconds) < 86400) || !['en', 'he'].includes(v.lang)) return ContentService.createTextOutput('skip');
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sh = ss.getSheetByName(SHEET);
    if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(HEAD); sh.setFrozenRows(1); }
    const row = [String(v.sid).slice(0, 40), v.start, num(v.seconds), num(v.maxScroll), list(v.projects),
                 num(v.videosStarted), num(v.videosFinished), v.reel ? 'yes' : 'no', list(v.contact),
                 v.introSkipped ? 'yes' : 'no', String(v.lang).slice(0, 4), String(v.device).slice(0, 10),
                 num(v.width), String(v.referrer).slice(0, 80)];
    const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().flat();
    const at = ids.indexOf(row[0]);
    if (at >= 0) sh.getRange(at + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}
const num = x => (typeof x === 'number' && isFinite(x)) ? x : 0;
const list = a => Array.isArray(a) ? [...new Set(a)].map(s => String(s).slice(0, 20)).join(', ') : '';

// Run once from the editor (select setup > Run) to create both tabs with a summary.
function setup() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  let s = ss.getSheetByName('Summary') || ss.insertSheet('Summary', 0);
  s.clear();
  const V = SHEET + '!';
  s.getRange('A1:B9').setValues([
    ['Visits', `=COUNTA(${V}A2:A)`],
    ['Average time on site (seconds)', `=IFERROR(ROUND(AVERAGE(${V}C2:C)),0)`],
    ['Bounce rate (left within 10s without opening anything)', `=IFERROR(COUNTIFS(${V}C2:C,"<10",${V}E2:E,"")/COUNTA(${V}A2:A),0)`],
    ['Opened at least one project', `=IFERROR(COUNTIF(${V}E2:E,"?*")/COUNTA(${V}A2:A),0)`],
    ['Watched the reel', `=IFERROR(COUNTIF(${V}H2:H,"yes")/COUNTA(${V}A2:A),0)`],
    ['Clicked email / WhatsApp', `=IFERROR((COUNTIF(${V}I2:I,"*email*")+COUNTIF(${V}I2:I,"*whatsapp*"))/COUNTA(${V}A2:A),0)`],
    ['Average scroll depth %', `=IFERROR(ROUND(AVERAGE(${V}D2:D)),0)`],
    ['Mobile visits', `=IFERROR(COUNTIF(${V}L2:L,"mobile")/COUNTA(${V}A2:A),0)`],
    ['Hebrew visits', `=IFERROR(COUNTIF(${V}K2:K,"he")/COUNTA(${V}A2:A),0)`],
  ]);
  s.getRange('B3:B6').setNumberFormat('0%'); s.getRange('B8:B9').setNumberFormat('0%');
  s.getRange('A11').setValue('Project'); s.getRange('B11').setValue('Times opened');
  const P = ['bayer','sagi','health','dl','catan','cornichon','bachelor','twins'];
  s.getRange(12, 1, P.length, 2).setValues(P.map(p => [p, `=COUNTIF(${V}E2:E,"*${p}*")`]));
  s.getRange('A1:A11').setFontWeight('bold'); s.setColumnWidth(1, 380);
}
