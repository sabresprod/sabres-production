{
/* ============ SETTINGS ============ */
const WHATSAPP_NUMBER = '972525443180';   // international format without + or spaces, e.g. 9725XXXXXXXX
const ANALYTICS_URL = 'https://script.google.com/macros/s/AKfycbwW9JWk0hfEBKTP4eCMtHW7WfEoMhiBh6vr2vEHFFGCfGXhR8P6HC7-BWKcFfBRLhwn/exec';     // Google Apps Script web-app URL (writes one row per visit to a Google Sheet)

/* ============ CONTENT ============ */
const M = 'media/';
const PROJECTS = [
  { id:'bayer', section:'career',
    en:{ client:'Bayer', title:'Going Green', hook:'Fifteen seconds to announce an entire electric fleet.',
      desc:'Bayer was replacing its employee fleet with electric cars, and the news had to land before anyone could scroll past it. I built the spot around AI-generated driving scenes and a tight, rhythmic cut, so the whole initiative reads in fifteen seconds and still feels like a big moment.',
      tags:['AI content','Video editing','Kling 3.0','Veo 3.1'], labels:['Going Green'] },
    he:{ client:'באייר', title:'עוברים לירוק', hook:'חמש־עשרה שניות כדי להכריז על צי רכבים חשמלי שלם.',
      desc:'באייר החליפה את צי הרכבים של העובדים ברכבים חשמליים, והבשורה הייתה צריכה לנחות לפני שמישהו יגלול הלאה. בניתי את הספוט סביב סצנות נהיגה שנוצרו ב־AI ועריכה הדוקה וקצבית, כך שכל היוזמה מובנת תוך חמש־עשרה שניות ועדיין מרגישה כמו רגע גדול.',
      tags:['תוכן AI','עריכת וידאו','Kling 3.0','Veo 3.1'], labels:['עוברים לירוק'] },
    videos:[{ key:'bayer', shape:'h', yt:'sDy2A3SgOQ0' }] },
  { id:'sagi', section:'career',
    en:{ client:'DJ Sagi Kariv', title:'Summer Tour & 36 Hours', hook:'A world tour, from the poster to the backstage.',
      desc:'For Sagi Kariv’s tour across New York, San Francisco and Toronto, I made the campaign around it: a neon, 90s-club teaser that drops the dates, and a raw documentary that follows 36 hours of the tour at full speed. One sells the hype. The other shows the person behind it.',
      tags:['Documentary','AI content','Video editing','Kling 3.0','Veo 3'], labels:['36 Hours','Tour teaser'] },
    he:{ client:'DJ שגיא קריב', title:'טור הקיץ ו־36 שעות', hook:'סיבוב הופעות עולמי, מהפוסטר ועד מאחורי הקלעים.',
      desc:'לסיבוב ההופעות של שגיא קריב בניו יורק, סן פרנסיסקו וטורונטו יצרתי את הקמפיין שמסביב: טיזר ניאון בהשראת מועדוני שנות ה־90 שחושף את התאריכים, ודוקו גולמי שעוקב אחרי 36 שעות של הטור במלוא המהירות. אחד מוכר את ההייפ. השני מראה את האדם שמאחוריו.',
      tags:['דוקומנטרי','תוכן AI','עריכת וידאו','Kling 3.0','Veo 3'], labels:['36 שעות','טיזר הטור'] },
    videos:[{ key:'sagi', shape:'v', yt:'XL9hxMrp6o0' }, { key:null, shape:'v', yt:'yiFBGXY513c' }] },
  { id:'health', section:'career',
    en:{ client:'Health & lifestyle creator', title:'Science, Made Watchable', hook:'Gut health, sleep and cell biology, under a minute each.',
      desc:'A short-form series that takes dense, scientific health topics and makes them easy to follow. Every episode gets its own AI-generated B-roll, matched to the topic and to the rhythm of the voiceover, inside a clean, minimal look that keeps the information front and centre.',
      tags:['Short-form','AI B-roll','Video editing','Kling 3.0'], labels:['Fibermaxxing','Urolithin A','Nasal breathing'] },
    he:{ client:'יוצר תוכן בריאות ולייפסטייל', title:'מדע שבא לצפות בו', hook:'בריאות המעי, שינה וביולוגיה של התא, פחות מדקה לכל נושא.',
      desc:'סדרת סרטונים קצרים שלוקחת נושאי בריאות מדעיים ודחוסים והופכת אותם לקלים להבנה. כל פרק מקבל B-roll משלו שנוצר ב־AI, מותאם לנושא ולקצב הקריינות, בתוך מראה נקי ומינימלי שמשאיר את המידע במרכז.',
      tags:['תוכן קצר','B-roll ב־AI','עריכת וידאו','Kling 3.0'], labels:['Fibermaxxing','Urolithin A','נשימה דרך האף'] },
    videos:[{ key:'health-fiber', shape:'v', yt:'xzPoXUn-elc' }, { key:'health-urolithin', shape:'v', yt:'b5q24chUBaM' },
            { key:'health-nasal', shape:'v', yt:'6dkvyPR4FhA' }] },
  { id:'dl', section:'career',
    en:{ client:'Dotan-Lidgi creative agency', title:'Design in Motion', hook:'Showcase films for the branding Dotan-Lidgi created.',
      desc:'Dotan-Lidgi is a branding and design studio, and in these films the studio\u2019s branding is the star. I took the identities and designs the studio created for its clients and turned them into short showcase films, adding the transitions, motion, subtitles, music and effects that let the work shine on social.',
      tags:['Brand showcase','Motion','Social','Video editing'], labels:['Ostia','Dog Market','Yiftach unit book'],
      notes:['The brand identity Dotan-Lidgi created for Ostia, a health-science company developing oral-health solutions.',
             'The new branding Dotan-Lidgi created for Dog Market, a pet store that went through a radical makeover.',
             'A book Dotan-Lidgi designed for the Yiftach unit. It follows the unit through the days of fighting since October 7, in photographs and in the fighters\u2019 own stories. I built the film from the studio\u2019s book designs, adding the transitions, subtitles, music and effects.'] },
    he:{ client:'סוכנות הקריאייטיב דותן־לידג׳י', title:'עיצוב בתנועה', hook:'סרטי תצוגה למיתוגים שדותן־לידג׳י יצרו.',
      desc:'דותן־לידג׳י הוא סטודיו למיתוג ועיצוב, ובסרטים האלה המיתוג של הסטודיו הוא הכוכב. לקחתי את הזהויות והעיצובים שהסטודיו יצר עבור הלקוחות שלו והפכתי אותם לסרטי תצוגה קצרים, עם המעברים, התנועה, הכתוביות, המוזיקה והאפקטים שנותנים לעבודה לזרוח ברשתות.',
      tags:['תצוגת מיתוג','מושן','סושיאל','עריכת וידאו'], labels:['Ostia','Dog Market','ספר יחידת יפתח'],
      notes:['הזהות המותגית שדותן־לידג׳י יצרו עבור Ostia, חברת health-science שמפתחת פתרונות לבריאות הפה.',
             'המיתוג החדש שדותן־לידג׳י יצרו עבור Dog Market, חנות חיות שעברה מייקאובר קיצוני.',
             'ספר שדותן־לידג׳י עיצבו עבור יחידת יפתח. הוא מלווה את היחידה בימי הלחימה מאז ה־7 באוקטובר, בתמונות ובסיפורים של הלוחמים עצמם. בניתי את הסרט מעיצובי הספר של הסטודיו, והוספתי את המעברים, הכתוביות, המוזיקה והאפקטים.'] },
    videos:[{ key:'ostia', shape:'p' }, { key:'dogmarket', shape:'p' }, { key:'yiftach', shape:'v' }] },
  { id:'brigade', section:'career',
    en:{ client:'Dotan-Lidgi creative agency', title:'A Pillar of Fire Before the Camp', hook:'Language editing for the 215th Artillery Brigade\u2019s commemorative book.',
      desc:'A 111-page commemorative book telling the story of the IDF\u2019s 215th Artillery Brigade, from Israel\u2019s early wars to the battles of October 7. The book was designed by the Dotan-Lidgi studio. I did the language editing and proofreading of the entire text, every chapter, caption and testimony, so the soldiers\u2019 stories read clearly and carry the weight they deserve.',
      tags:['Language editing','Proofreading','Hebrew','Book'], labels:Array(11).fill(''),
      notes:Array(11).fill('Book design: Dotan-Lidgi studio. Language editing and proofreading: Tzabar Atlan.') },
    he:{ client:'סוכנות הקריאייטיב דותן־לידג׳י', title:'עמוד האש לפני המחנה', hook:'עריכה לשונית והגהה לספר ההנצחה של חטיבת התותחנים 215.',
      desc:'ספר הנצחה בן 111 עמודים שמספר את סיפורה של חטיבת התותחנים 215, ממלחמות ישראל הראשונות ועד הקרבות של 7 באוקטובר. את הספר עיצב סטודיו דותן־לידג׳י. אני ערכתי לשונית והגהתי את כל הטקסט, כל פרק, כל כיתוב וכל עדות, כדי שסיפורי הלוחמים ייקראו בבהירות ובכובד שמגיע להם.',
      tags:['עריכה לשונית','הגהה','עברית','ספר'], labels:Array(11).fill(''),
      notes:Array(11).fill('עיצוב הספר: סטודיו דותן־לידג׳י. עריכה לשונית והגהה: צבר אטלן.') },
    videos:[{ key:'brigade-1', shape:'b', img:true }, ...['006','009','019','023','030','031','034','050','083','101'].map(n => ({ key:'b215-' + n, shape:'b', img:true, flat:true }))] },
  { id:'catan', section:'outlet',
    en:{ title:'CATAN: Ruin Years of Friendship in One Hour', hook:'An epic trailer for the board game that ends friendships.',
      desc:'As a devoted player I kept noticing the same thing: Catan turns best friends into sworn enemies. So I made a trailer that opens as a grand, cinematic saga of empires and harbours, then cuts straight to the table-flipping reality of game night. AI-made scenes, dubbing, and a punchline every player recognises.',
      tags:['AI content','Dubbing','Video editing'], labels:['Trailer'] },
    he:{ title:'קטאן: להרוס שנים של חברות בשעה אחת', hook:'טריילר אפי למשחק הקופסה שמפרק חברויות.',
      desc:'כשחקן מושבע שמתי לב שוב ושוב לאותו דבר: קטאן הופך חברים הכי טובים לאויבים מושבעים. אז יצרתי טריילר שנפתח כסאגה קולנועית ומפוארת של אימפריות ונמלים, וחותך ישר למציאות של ערב משחק עם שולחן מתהפך. סצנות AI, דיבוב, ופאנץ׳ שכל שחקן מזהה.',
      tags:['תוכן AI','דיבוב','עריכת וידאו'], labels:['טריילר'] },
    videos:[{ key:'catan', shape:'h', yt:'HHc5nEeeFtQ' }] },
  { id:'cornichon', section:'outlet',
    en:{ title:'La Passion Pour Les Cornichons', hook:'A luxury perfume ad. For pickles.',
      desc:'One of my first AI projects, and still a favourite. It opens like a high-end French fragrance campaign, slow, lush and very serious, and then reveals the product: a pickle. Proof that AI can build a completely convincing world, and that it’s more fun when you don’t take it too seriously.',
      tags:['AI content','Video editing'], labels:['The ad'] },
    he:{ title:'La Passion Pour Les Cornichons', hook:'פרסומת לבושם יוקרתי, בניחוח מלפפונים חמוצים המוכר, הידוע והאהוב.',
      desc:'אחד מפרויקטי ה־AI הראשונים שלי, ועדיין מהאהובים עליי. הוא נפתח כמו קמפיין בשמים צרפתי יוקרתי, איטי, עשיר ורציני מאוד, ואז חושף את המוצר: מלפפון חמוץ. הוכחה ש־AI יכול לבנות עולם משכנע לגמרי, ושזה כיף יותר כשלא לוקחים אותו יותר מדי ברצינות.',
      tags:['תוכן AI','עריכת וידאו'], labels:['הפרסומת'] },
    videos:[{ key:'cornichon', shape:'h', yt:'JQKZs5qGmZI' }] },
  { id:'bachelor', section:'outlet',
    en:{ client:'For two close friends', title:'The Last Night Single', hook:'A roast and a love letter, animated.',
      desc:'For the bachelor and bachelorette night of two close friends, I turned their real stories into animated, AI-boosted scenes. Funny enough for a crowd that knows them by heart, warm enough to send them off properly.',
      tags:['AI animation','Storytelling','Video editing'], labels:['The film'] },
    he:{ client:'לשני חברים קרובים', title:'הלילה האחרון כרווקים', hook:'רוסט ומכתב אהבה, באנימציה.',
      desc:'למסיבת הרווקים והרווקות של שני חברים קרובים הפכתי את הסיפורים האמיתיים שלהם לסצנות מונפשות בעזרת AI. מצחיק מספיק לקהל שמכיר אותם בעל פה, וחם מספיק כדי לשלוח אותם לדרך כמו שצריך.',
      tags:['אנימציית AI','סטוריטלינג','עריכת וידאו'], labels:['הסרט'] },
    videos:[{ key:'bachelor', shape:'h' }] },
  { id:'twins', section:'outlet',
    en:{ client:'For family', title:'Roni & Itai Turn 12', hook:'Two kids, twelve years, one film they’ll keep forever.',
      desc:'When the twins in my family turned twelve, a slideshow wasn’t going to cut it. I collected video blessings from the people who love them, turned their dreams and inside jokes into AI-animated scenes, and cut it all into a six-minute film made to get the whole room laughing, and then a little teary. The same craft I bring to brands, pointed at the people who matter most. That’s Sabres: original work, with a heart.',
      tags:['Family film','AI animation','Storytelling','Video editing'], labels:['The film'] },
    he:{ client:'למשפחה', title:'רוני ואיתי בני 12', hook:'שני ילדים, שתים־עשרה שנים, סרט אחד שיישאר איתם לתמיד.',
      desc:'כשהתאומים במשפחה שלי הגיעו לגיל שתים־עשרה, מצגת תמונות לא הייתה מספיקה. אספתי ברכות וידאו מהאנשים שאוהבים אותם, הפכתי את החלומות ואת הבדיחות הפנימיות שלהם לסצנות שהונפשו ב־AI, וערכתי הכל לסרט של שש דקות שנועד להצחיק את כל החדר, ואז לרגש אותו קצת. אותה מלאכה שאני מביא למותגים, מכוונת לאנשים שהכי חשובים. זה Sabres: עבודה מקורית, עם לב.',
      tags:['סרט משפחתי','אנימציית AI','סטוריטלינג','עריכת וידאו'], labels:['הסרט'] },
    videos:[{ key:'twins', shape:'h' }] },
];
const REEL = { id:'reel', section:'reel',
  en:{ client:'Sabres Production', title:'Showreel', hook:'The work, in under a minute.', desc:'A quick cut through client work and personal projects. Every project below has the full film.', tags:['Showreel'], labels:['Reel'] },
  he:{ client:'Sabres Production', title:'שואוריל', hook:'העבודות, בפחות מדקה.', desc:'חיתוך מהיר בין עבודות ללקוחות ופרויקטים אישיים. לכל פרויקט באתר יש את הסרט המלא.', tags:['שואוריל'], labels:['שואוריל'] },
  videos:[{ key:'reel', shape:'h' }] };

const UI = {
  en:{ skipIntro:'Skip intro', navWork:'Work', navAbout:'About', navCta:'Start a project',
    lede:'Video editing and AI-made worlds for brands, artists and the people you love.',
    reel:'Watch the reel', hint:'Scroll to fly through the work. Click any screen to watch it.',
    workTitle:'Selected work', fAll:'All', fCareer:'Client work', fOutlet:'Creative outlet', outlet:'Creative outlet',
    clients:'Worked with', aboutTitle:'Prickly on the outside. Sweet on the inside.',
    about1:'Sabres Production is the studio name of Tzabar Atlan, an editor and AI content creator. Like the cactus it’s named after, the work has two sides: a sharp, fast, scroll-stopping edge, and a soft centre that makes people actually feel something.',
    about2:'I take a brief from a single sentence to a finished film: the idea, the AI-generated scenes the camera could never get, the edit, the sound and the subtitles. Corporate launches, world tours, science explainers and family milestones all get the same treatment. Their own idea, never a template.',
    s1t:'Video editing', s1:'From 15-second spots to full-length films, cut for pace and for the platform it lives on.',
    s2t:'AI content creation', s2:'Custom scenes, B-roll and whole worlds with Kling, Veo and the newest tools, made to look real or made to look impossible.',
    s3t:'Storytelling', s3:'The concept, the arc and the punchline, worked out before a single frame is made.',
    s4t:'Dubbing', s4:'Voice adaptation that keeps tone, timing and emotion intact across languages.',
    s5t:'Language editing', s5:'Hebrew language editing and proofreading for books, campaigns and scripts, so every word lands exactly right.',
    contactTitle:'Got an idea? Let’s make it real.', contactText:'Tell me what you’re making, who it’s for and when you need it. I’ll come back with a concept.',
    foot:'Made in Israel, one cut at a time.', waBtn:'Message me on WhatsApp', videos:n => `${n} videos`, images:n => `${n} images`, upNext:'Up next', playNow:'Play now', cancel:'Cancel',
    youtube:'Watch on YouTube', play:'Play', close:'Close', langBtn:'עב', langLabel:'עברית',
    wa:'Hi Tzabar! I saw your work on the Sabres site and I’d love to talk about a project 🎬' },
  he:{ skipIntro:'דלגו על הפתיח', navWork:'עבודות', navAbout:'אודות', navCta:'בואו נתחיל פרויקט',
    lede:'עריכת וידאו ועולמות שנבנו ב־AI, למותגים, לאמנים ולאנשים שאתם אוהבים.',
    reel:'צפו בשואוריל', hint:'גללו כדי לטוס בין העבודות. לחצו על מסך כדי לצפות.',
    workTitle:'עבודות נבחרות', fAll:'הכל', fCareer:'עבודות ללקוחות', fOutlet:'יצירה חופשית', outlet:'יצירה חופשית',
    clients:'עבדתי עם', aboutTitle:'עוקצני מבחוץ. מתוק מבפנים.',
    about1:'נעים מאוד, אני צבר. סברס פרודקשן הוא הסטודיו שלי, וכמו השם, לעבודה שלי יש קצה חד ומהיר שעוצר את הגלילה, ולב רך שגורם לאנשים להרגיש משהו באמת.',
    about2:'אני לוקח בריף ממשפט אחד ועד סרט גמור: הרעיון, סצנות ה־AI שמצלמה לא הייתה מצליחה לצלם, העריכה, הסאונד והכתוביות. השקות של חברות, סיבובי הופעות, הסברים מדעיים ואירועים משפחתיים מקבלים את אותו יחס: רעיון משלהם, אף פעם לא תבנית.',
    s1t:'עריכת וידאו', s1:'מספוטים של 15 שניות ועד סרטים באורך מלא, בקצב שמתאים לפלטפורמה שבה הם יחיו.',
    s2t:'יצירת תוכן AI', s2:'סצנות, B-roll ועולמות שלמים עם Kling, Veo והכלים החדשים ביותר. שייראו אמיתיים, או שייראו בלתי אפשריים.',
    s3t:'סטוריטלינג', s3:'הקונספט, הקשת הסיפורית והפאנץ׳, עוד לפני שנוצר פריים אחד.',
    s4t:'דיבוב', s4:'התאמת קול ששומרת על הטון, התזמון והרגש בין שפות.',
    s5t:'עריכה לשונית', s5:'עריכה לשונית והגהה בעברית לספרים, לקמפיינים ולתסריטים, כדי שכל מילה תהיה בדיוק במקום.',
    contactTitle:'יש לכם רעיון? בואו נהפוך אותו לסרט.', contactText:'כתבו לי בכמה מילים מה אתם רוצים ליצור, בשביל מי ועד מתי, ואחזור אליכם עם רעיון ראשון.', waBtn:'שלחו לי הודעה בוואטסאפ',
    foot:'נוצר בישראל, חיתוך אחרי חיתוך.', videos:n => `${n} סרטונים`, images:n => `${n} תמונות`, upNext:'הבא בתור', playNow:'נגנו עכשיו', cancel:'ביטול',
    youtube:'צפו ביוטיוב', play:'נגן', close:'סגירה', langBtn:'EN', langLabel:'English',
    wa:'היי צבר! ראיתי את העבודות שלך באתר של Sabres ואשמח לדבר על פרויקט 🎬' },
};

let LANG = 'en';
try { const saved = localStorage.getItem('sabresLang'); LANG = saved || ((navigator.language || '').toLowerCase().startsWith('he') ? 'he' : 'en'); } catch (e) {}
const t = k => UI[LANG][k];
const P = (p, k) => (p[LANG] && p[LANG][k] !== undefined ? p[LANG][k] : p.en[k]);
const kindLabel = p => p.section === 'career' ? P(p, 'client') : (p.section === 'reel' ? 'Sabres' : t('outlet'));
const loopSrc = k => `${M}loops/${k}.mp4`;
const posterSrc = k => `${M}posters/${k}.jpg`;
const fullSrc = k => `${M}full/${k}.mp4`;
const imgSrc = k => `${M}book/${k}.webp`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = id => id === 'reel' ? REEL : PROJECTS.find(x => x.id === id);

/* ============ ANALYTICS (one row per visit, written to a Google Sheet) ============ */
const visit = { sid: Math.random().toString(36).slice(2, 10) + Date.now().toString(36), start: new Date().toISOString(),
  device: matchMedia('(pointer: coarse)').matches ? 'mobile' : 'desktop', width: innerWidth,
  referrer: (() => { try { return document.referrer ? new URL(document.referrer).hostname : 'direct'; } catch (e) { return 'direct'; } })(),
  lang: LANG, introSkipped: false, maxScroll: 0, projects: [], videosStarted: 0, videosFinished: 0, reel: false, contact: [], seconds: 0 };
const t0 = performance.now();
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  visit.maxScroll = Math.max(visit.maxScroll, Math.round(100 * scrollY / Math.max(1, max)));
}, { passive: true });
function sendVisit() {
  if (!ANALYTICS_URL) return;
  visit.seconds = Math.round((performance.now() - t0) / 1000); visit.lang = LANG;
  try { navigator.sendBeacon(ANALYTICS_URL, JSON.stringify(visit)); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendVisit(); });
addEventListener('pagehide', sendVisit);
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  if (a.href.startsWith('mailto:')) visit.contact.push('email');
  else if (a.href.includes('wa.me')) visit.contact.push('whatsapp');
  else if (a.href.includes('linkedin')) visit.contact.push('linkedin');
  else if (a.href.includes('youtube')) visit.contact.push('youtube');
});

/* ============ VIEWER ============ */
const viewer = document.getElementById('viewer');
const vMedia = document.getElementById('vMedia');
let lastFocus = null, cur = null, countdown = null;
const ORDER = PROJECTS.flatMap(p => p.videos.map((v, i) => ({ id: p.id, i })));
function nextOf(id, i) {
  if (id === 'reel') return ORDER[0];
  const n = ORDER.findIndex(o => o.id === id && o.i === i);
  return ORDER[(n + 1) % ORDER.length];
}
function clearCountdown() { if (countdown) { clearInterval(countdown); countdown = null; } }
function showNextUp(p, i) {
  const nx = nextOf(p.id, i), np = byId(nx.id);
  const label = np.id === p.id ? P(np, 'labels')[nx.i] : P(np, 'title');
  const box = document.createElement('div'); box.className = 'next-up';
  box.innerHTML = `<p class="nu-k">${esc(t('upNext'))}</p><p class="nu-t">${esc(label)}</p>
    <div class="nu-row"><button type="button" class="nu-play"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" class="nu-ring"/></svg><span>${esc(t('playNow'))}</span></button>
    <button type="button" class="nu-cancel">${esc(t('cancel'))}</button></div>`;
  vMedia.appendChild(box);
  let left = 5; const ring = box.querySelector('.nu-ring');
  ring.style.strokeDashoffset = 0;
  requestAnimationFrame(() => { ring.style.transition = 'stroke-dashoffset 5s linear'; ring.style.strokeDashoffset = 100.5; });
  const go = () => { clearCountdown(); openProject(nx.id, nx.i, true); };
  box.querySelector('.nu-play').onclick = go;
  box.querySelector('.nu-cancel').onclick = () => { clearCountdown(); box.remove(); };
  countdown = setInterval(() => { if (--left <= 0) go(); }, 1000);
}
function showVideo(p, i, dir) {
  clearCountdown(); const prevIdx = cur && cur.p === p ? cur.prev : undefined; cur = { p, i, prev: prevIdx };
  const v = p.videos[i];
  if (v.img) {
    bookView(p, i, dir);
  } else if (v.key) {
    vMedia.innerHTML = `<video class="${v.shape !== 'h' ? 'vert' : ''}" src="${fullSrc(v.key)}" poster="${posterSrc(v.key)}" controls autoplay playsinline></video>`;
    const el = vMedia.querySelector('video');
    el.addEventListener('error', () => { if (v.yt) ytFallback(v, p, i); }, { once:true });
    el.addEventListener('play', () => visit.videosStarted++, { once:true });
    el.addEventListener('ended', () => { visit.videosFinished++; showNextUp(p, i); });
  } else if (v.yt) ytFallback(v, p, i);
  document.querySelectorAll('#vTabs button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  const notes = P(p, 'notes'), note = document.getElementById('vNote');
  note.hidden = !(notes && notes[i]); note.textContent = notes && notes[i] || '';
}
/* book: the pages turn like a real Hebrew book (left page flips over to the right) */
let turning = false;
function bookView(p, i, dir) {
  const n = p.videos.length, v = p.videos[i], src = imgSrc(v.key);
  let stage = vMedia.querySelector('.bk-stage');
  if (!stage) {
    vMedia.innerHTML = `<div class="book"><div class="bk-stage"><img class="bk-img" src="${src}" alt=""></div>
      <button type="button" class="bk bk-prev" dir="ltr" aria-label="Previous page"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="bk bk-next" dir="ltr" aria-label="Next page"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <span class="bk-count" dir="ltr"></span></div>`;
    stage = vMedia.querySelector('.bk-stage');
    const go = d => { if (turning || !cur) return; const nn = cur.p.videos.length; const to = (cur.i + d + nn) % nn; cur.prev = cur.i; showVideo(cur.p, to, d); };
    vMedia.querySelector('.bk-prev').onclick = () => go(-1);
    vMedia.querySelector('.bk-next').onclick = () => go(1);
    stage.onclick = () => go(1);
  } else {
    const from = cur.prev, A = from != null ? p.videos[from] : null, img = stage.querySelector('.bk-img');
    const pre = new Image(); pre.src = src;
    const swap = () => { img.src = src; };
    if (A && A.flat && v.flat && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      turning = true;
      pre.decode().catch(() => {}).then(() => turnPage(stage, imgSrc(A.key), src, dir || 1, () => { swap(); turning = false; }));
    } else {
      img.style.opacity = 0;
      pre.decode().catch(() => {}).then(() => { swap(); img.style.opacity = 1; });
    }
  }
  vMedia.querySelector('.bk-count').textContent = `${i + 1} / ${n}`;
  stage.querySelector('.bk-img').alt = P(p, 'title');
  [1, 2].forEach(k => { const nx = p.videos[(i + k) % n]; if (nx) new Image().src = imgSrc(nx.key); });
}
function turnPage(stage, A, B, dir, done) {
  const fwd = dir > 0;
  const still = document.createElement('div');
  still.className = 'bk-still ' + (fwd ? 'right' : 'left');
  still.style.backgroundImage = `url("${A}")`;
  const leaf = document.createElement('div');
  leaf.className = 'bk-leaf ' + (fwd ? 'left' : 'right');
  leaf.innerHTML = `<div class="bk-face front" style="background-image:url('${A}')"></div><div class="bk-face back" style="background-image:url('${B}')"></div>`;
  const img = stage.querySelector('.bk-img');
  img.src = B;
  stage.append(still, leaf);
  requestAnimationFrame(() => requestAnimationFrame(() => { leaf.style.transform = `rotateY(${fwd ? 180 : -180}deg)`; }));
  let ended = false;
  const end = () => { if (ended) return; ended = true; still.remove(); leaf.remove(); done(); };
  leaf.addEventListener('transitionend', end, { once: true });
  setTimeout(end, 1300);
}

function ytFallback(v, p, i) {
  vMedia.innerHTML = `<div class="v-fallback"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.yt)}?autoplay=1&rel=0" allow="autoplay; fullscreen" allowfullscreen title="${esc(P(p, 'labels')[i])}"></iframe><a href="https://youtu.be/${esc(v.yt)}">${esc(t('youtube'))}</a></div>`;
  const fr = vMedia.querySelector('iframe'), cu = document.getElementById('cursor');
  fr.addEventListener('mouseenter', () => cu.classList.add('off'));
  fr.addEventListener('mouseleave', () => cu.classList.remove('off'));
}
function fillViewer(p) {
  document.getElementById('vClient').textContent = kindLabel(p);
  document.getElementById('vTitle').textContent = P(p, 'title');
  document.getElementById('vHook').textContent = P(p, 'hook');
  document.getElementById('vDesc').textContent = P(p, 'desc');
  document.getElementById('vTags').innerHTML = P(p, 'tags').map(x => `<li>${esc(x)}</li>`).join('');
  const tabs = document.getElementById('vTabs');
  tabs.innerHTML = p.videos.length > 1 && !p.videos[0].img ? P(p, 'labels').map((l, j) => `<button type="button" data-i="${j}">${esc(l)}</button>`).join('') : '';
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) showVideo(p, +b.dataset.i); };
}
function openProject(id, i = 0, keepFocus) {
  const p = byId(id); if (!p) return;
  if (!keepFocus && viewer.hidden) lastFocus = document.activeElement;
  fillViewer(p);
  viewer.hidden = false; viewer.classList.remove('open'); void viewer.offsetWidth; viewer.classList.add('open');
  document.querySelectorAll('main, header, footer, .wa-float').forEach(el => el.inert = true);
  document.body.style.overflow = 'hidden';
  showVideo(p, i);
  if (id === 'reel') visit.reel = true; else if (!visit.projects.includes(id)) visit.projects.push(id);
  if (id !== 'reel' && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  document.getElementById('vClose').focus();
}
function closeViewer() {
  clearCountdown();
  viewer.hidden = true; viewer.classList.remove('open');
  document.querySelectorAll('main, header, footer, .wa-float').forEach(el => el.inert = false);
  vMedia.innerHTML = ''; document.body.style.overflow = ''; cur = null;
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  lastFocus && lastFocus.focus();
}
document.getElementById('vClose').addEventListener('click', closeViewer);
viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
document.addEventListener('keydown', e => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') closeViewer();
  if (cur && cur.p.videos[cur.i].img && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const btn = vMedia.querySelector((e.key === 'ArrowRight') ? '.bk-next' : '.bk-prev');
    btn && btn.click();
  }
});
document.getElementById('reelBtn').addEventListener('click', () => openProject('reel'));
const fromHash = () => { const id = location.hash.slice(1); if (PROJECTS.some(p => p.id === id)) openProject(id); };
addEventListener('hashchange', fromHash);

/* ============ WORK GRID + CLIENTS ============ */
const grid = document.getElementById('grid');
function renderGrid() {
  grid.innerHTML = PROJECTS.map(p => {
    const k = p.videos.find(v => v.key).key;
    return `<li data-section="${p.section}"><a class="tile" href="#${p.id}" data-id="${p.id}">
      <div class="tile-media"><img src="${posterSrc(k)}" alt="" loading="lazy">${p.videos[0].img ? '' : `<video src="${loopSrc(k)}" muted loop playsinline preload="none"></video>`}
      ${p.videos.length > 1 ? `<span class="tile-count">${esc(t(p.videos[0].img ? 'images' : 'videos')(p.videos.length))}</span>` : ''}</div>
      <h3>${esc(P(p, 'title'))}</h3><p>${esc(kindLabel(p))}. ${esc(P(p, 'hook'))}</p></a></li>`;
  }).join('');
  grid.querySelectorAll('.tile').forEach(tile => {
    const v = tile.querySelector('video'); if (!v) return;
    const on = () => v.play().catch(() => {}), off = () => v.pause();
    tile.addEventListener('mouseenter', on); tile.addEventListener('focus', on);
    tile.addEventListener('mouseleave', off); tile.addEventListener('blur', off);
  });
  const f = document.querySelector('.filters [aria-selected=true]').dataset.filter;
  grid.querySelectorAll('li').forEach(li => li.hidden = f !== 'all' && li.dataset.section !== f);
}
grid.addEventListener('click', e => { const tile = e.target.closest('.tile'); if (tile) { e.preventDefault(); openProject(tile.dataset.id); } });
document.querySelector('.filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-selected', x === b));
  grid.querySelectorAll('li').forEach(li => li.hidden = b.dataset.filter !== 'all' && li.dataset.section !== b.dataset.filter);
});
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', document.documentElement.classList.contains('no-gl') ? scrollY > 30 : scrollY > document.getElementById('work').offsetTop - 90);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ============ LANGUAGE + WHATSAPP ============ */
const waHref = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('wa'))}`;
function applyLang() {
  document.documentElement.lang = LANG; document.documentElement.dir = LANG === 'he' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  const lb = document.getElementById('lang'); lb.textContent = t('langBtn'); lb.setAttribute('aria-label', t('langLabel'));
  document.getElementById('vClose').setAttribute('aria-label', t('close'));
  document.querySelector('.c-ring span').textContent = t('play');
  ['waFloat', 'waLink'].forEach(id => { const a = document.getElementById(id); a.hidden = !WHATSAPP_NUMBER; a.href = waHref(); a.target = '_blank'; a.rel = 'noopener'; });
  renderGrid();
  if (window.__renderStageText) window.__renderStageText();
  if (cur) { const { p, i } = cur; clearCountdown(); vMedia.querySelector('.next-up')?.remove(); fillViewer(p); document.querySelectorAll('#vTabs button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); const notes = P(p, 'notes'), note = document.getElementById('vNote'); note.hidden = !(notes && notes[i]); note.textContent = notes && notes[i] || ''; }
}
document.getElementById('lang').addEventListener('click', () => {
  LANG = LANG === 'he' ? 'en' : 'he';
  try { localStorage.setItem('sabresLang', LANG); } catch (e) {}
  applyLang();
});
applyLang();

/* ============ CURSOR ============ */
const cursor = document.getElementById('cursor');
if (matchMedia('(pointer: fine)').matches) {
  cursor.hidden = false; document.documentElement.classList.add('has-cursor');
  const dot = document.getElementById('cDot'), ring = document.getElementById('cRing');
  const slow = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = -100, y = -100, rx = x, ry = y, tilt = 0;
  addEventListener('pointermove', e => {
    tilt = Math.max(-25, Math.min(25, (e.clientX - x) * 1.5)); x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg)`;
    const tg = e.target;
    const play = tg.closest && (tg.closest('.tile,.card') || (tg.id === 'gl' && tg.classList.contains('hovering')));
    const link = tg.closest && tg.closest('a,button,[role=tab],[role=slider],video');
    cursor.classList.toggle('is-play', !!play);
    cursor.classList.toggle('is-link', !play && !!link);
  }, { passive: true });
  addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  document.addEventListener('pointerleave', () => { x = y = rx = ry = -100; });
  (function follow() {
    rx += (x - rx) * (slow ? 0.18 : 1); ry += (y - ry) * (slow ? 0.18 : 1); tilt *= 0.85;
    dot.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(follow);
  })();
}

/* ============ INTRO ============ */
let screensOnAt = 0; // when the 3D screens switch on (0 = already on)
{
  const ov = document.getElementById('intro-ov');
  let seen = false;
  try { seen = sessionStorage.getItem('sabresIntro') === '1'; } catch (e) {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const deepLink = PROJECTS.some(p => '#' + p.id === location.hash);
  if (!seen && !reduce && !deepLink && window.gsap) {
    try { sessionStorage.setItem('sabresIntro', '1'); } catch (e) {}
    ov.hidden = false; document.body.style.overflow = 'hidden';
    screensOnAt = Infinity;
    gsap.set('#iDisc', { scale: 0 });
    gsap.set('#iText', { clipPath: 'inset(0 0 100% 0)', y: 18 });
    gsap.set('#ground line', { scaleX: 0, transformOrigin: '50% 50%' });
    gsap.set('#pBase', { scale: 0, transformOrigin: '50% 100%' });
    gsap.set('#pLeft', { scale: 0, transformOrigin: '85% 90%' });
    gsap.set('#pTop', { scale: 0, transformOrigin: '50% 100%' });
    gsap.set('#pRight', { scale: 0, transformOrigin: '10% 95%' });
    gsap.set('.intro .fruit', { scale: 0, transformOrigin: '50% 100%' });
    const finish = () => { ov.hidden = true; document.body.style.overflow = ''; screensOnAt = performance.now(); };
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: finish })
      .to('#iDisc', { scale: 1, duration: .45, ease: 'back.out(1.6)' })
      .to('#iText', { clipPath: 'inset(0 0 0% 0)', y: 0, duration: .35 }, '-=.2')
      .to('#ground line', { scaleX: 1, duration: .25, stagger: .05 }, '-=.15')
      .to('#pBase', { scale: 1, duration: .5, ease: 'elastic.out(1,.55)' }, '-=.05')
      .to(['#pLeft', '#pRight'], { scale: 1, duration: .5, ease: 'elastic.out(1,.5)', stagger: .08 }, '-=.32')
      .to('#pTop', { scale: 1, duration: .45, ease: 'elastic.out(1,.5)' }, '-=.3')
      .to('.intro .fruit', { scale: 1, duration: .4, ease: 'back.out(3)', stagger: .1 }, '-=.25')
      .to('#cactus', { rotation: 6, transformOrigin: '45% 95%', duration: .1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, '-=.15')
      .to('#iLogo', { scale: 16, transformOrigin: '50% 82%', duration: .6, ease: 'power3.in' }, '+=.1')
      .to('#iText,#cactus', { opacity: 0, duration: .2 }, '<+.25')
      .to(ov, { opacity: 0, duration: .35, ease: 'none' }, '-=.15');
    const skip = () => { visit.introSkipped = tl.progress() < .9; tl.progress(1); };
    document.getElementById('iSkip').addEventListener('click', skip);
    ov.addEventListener('click', skip);
    addEventListener('keydown', function k() { if (!ov.hidden) skip(); removeEventListener('keydown', k); });
  }
  if (deepLink) setTimeout(fromHash, 50);
}

/* ============ STAGE ============ */
const SCREENS = [];
PROJECTS.forEach(p => p.videos.forEach((v, i) => { if (v.key && (!v.img || i === 0)) SCREENS.push({ p, i, v }); }));
const screenLabel = s => s.p.videos.length > 1 ? P(s.p, 'labels')[s.i] : kindLabel(s.p);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canGL = (() => { try { const c = document.createElement('canvas'); return !!(window.THREE && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } })();
const useGL = canGL && !reduce && innerWidth > 760 && innerWidth > innerHeight * 0.9;

if (!useGL) {
  document.documentElement.classList.add('no-gl');
  const cards = document.getElementById('cards');
  window.__renderStageText = () => {
    cards.innerHTML = SCREENS.map((s, n) => `<button class="card" type="button" data-n="${n}">
      ${s.v.img ? `<img src="${posterSrc(s.v.key)}" alt="">` : `<video src="${loopSrc(s.v.key)}" poster="${posterSrc(s.v.key)}" muted loop playsinline ${n < 3 ? 'autoplay preload="metadata"' : 'preload="none"'}></video>`}
      <b>${esc(P(s.p, 'title'))}</b><span>${esc(screenLabel(s))}</span></button>`).join('');
    // play only the cards in view
    const io = new IntersectionObserver(es => es.forEach(en => { const v = en.target.querySelector('video'); if (!v) return; en.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { root: cards, threshold: .5 });
    cards.querySelectorAll('.card').forEach(c => io.observe(c));
  };
  window.__renderStageText();
  cards.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) { const s = SCREENS[+c.dataset.n]; openProject(s.p.id, s.i); } });
  cards.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    cards.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * cards.clientWidth * 0.7, behavior: 'smooth' });
  });
} else {
  const T = THREE;
  const canvas = document.getElementById('gl');
  const stage = document.getElementById('stage');
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(50, 1, 0.1, 100);

  const SIZE = { h:[3.4, 1.91], v:[1.3, 2.31], p:[1.75, 2.19], b:[2.9, 1.93] };
  const vert = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
  const frag = `uniform sampler2D map; uniform vec2 uSize; uniform float uHover; uniform float uFade; varying vec2 vUv;
    float rbox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
    void main(){ vec2 p=(vUv-0.5)*uSize; float r=0.12; float d=rbox(p,uSize*0.5,r);
      vec3 c=texture2D(map,vUv).rgb; float edge=smoothstep(-0.05,0.0,d)*uHover;
      c=mix(c,vec3(0.18,0.89,0.25),edge); float a=1.0-smoothstep(-0.004,0.004,d);
      gl_FragColor=vec4(c,a*uFade); }`;

  const loader = new T.TextureLoader();
  const meshes = [];
  SCREENS.forEach((s, n) => {
    // start with the poster; swap to the looping video only when the camera gets close
    const poster = loader.load(posterSrc(s.v.key)); poster.encoding = T.sRGBEncoding;
    const [w, h] = SIZE[s.v.shape];
    const mat = new T.ShaderMaterial({ uniforms: { map:{value:poster}, uSize:{value:new T.Vector2(w,h)}, uHover:{value:0}, uFade:{value:1} }, vertexShader: vert, fragmentShader: frag, transparent: true });
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    const a = n * 2.399;
    const base = new T.Vector3(Math.cos(a) * (2.6 + (n % 3) * 0.5) + 1.2, Math.sin(a) * 1.5, -n * 3.1 - 1);
    mesh.position.copy(base);
    mesh.userData = { s, video: null, base, x0: base.x, hover: 0, seed: n * 1.7, delay: 80 + Math.random() * 700 };
    scene.add(mesh); meshes.push(mesh);
  });
  function wake(m) {
    const u = m.userData; if (u.video || u.s.v.img) return;
    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto' });
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    video.src = loopSrc(u.s.v.key); u.video = video;
    video.addEventListener('playing', () => {
      const tex = new T.VideoTexture(video); tex.minFilter = T.LinearFilter; tex.encoding = T.sRGBEncoding;
      m.material.uniforms.map.value = tex;
    }, { once: true });
  }
  meshes.slice(0, 4).forEach(wake);
  const lastZ = meshes[meshes.length - 1].userData.base.z;
  const span = lastZ - 2 - 7;

  // drifting dust in brand colours
  const N = 500, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const green = new T.Color(0x2fe23f), pink = new T.Color(0xff6f7d), lilac = new T.Color(0xb9afe8);
  for (let i = 0; i < N; i++) {
    pos.set([(Math.random() - .5) * 18, (Math.random() - .5) * 10, 6 - Math.random() * (Math.abs(lastZ) + 16)], i * 3);
    const c = [green, pink, lilac, lilac][i % 4]; col.set([c.r, c.g, c.b], i * 3);
  }
  const pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.BufferAttribute(pos, 3));
  pg.setAttribute('color', new T.BufferAttribute(col, 3));
  const dotc = document.createElement('canvas'); dotc.width = dotc.height = 32;
  const dc = dotc.getContext('2d'); dc.fillStyle = '#fff'; dc.beginPath(); dc.arc(16, 16, 14, 0, Math.PI * 2); dc.fill();
  scene.add(new T.Points(pg, new T.PointsMaterial({ size: 0.06, map: new T.CanvasTexture(dotc), vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false })));

  /* timeline: an edit-suite scrubber with one marker per screen */
  const tlBox = document.getElementById('timeline'), track = document.getElementById('track');
  const markers = document.getElementById('markers'), playhead = document.getElementById('playhead'), tc = document.getElementById('tc');
  tlBox.hidden = false;
  const markerProg = m => Math.min(1, Math.max(0, (m.userData.base.z + 3 - 7) / span));
  window.__renderStageText = () => {
    const side = document.documentElement.dir === 'rtl' ? -1 : 1;
    meshes.forEach(m => { m.userData.base.x = side * m.userData.x0; m.position.x = m.userData.base.x; });
    markers.innerHTML = meshes.map((m, n) => `<button type="button" class="mk mk-${m.userData.s.p.section}" data-n="${n}" style="inset-inline-start:${(markerProg(m) * 100).toFixed(2)}%" aria-label="${esc(P(m.userData.s.p, 'title'))}"><span class="mk-tip">${esc(P(m.userData.s.p, 'title'))}</span></button>`).join('');
  };
  window.__renderStageText();
  const scrollToProg = (p, smooth) => {
    const top = stage.offsetTop + p * (stage.offsetHeight - innerHeight);
    scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
  };
  const progFromX = x => {
    const r = track.getBoundingClientRect();
    let p = (x - r.left) / r.width; if (document.documentElement.dir === 'rtl') p = 1 - p;
    return Math.min(1, Math.max(0, p));
  };
  markers.addEventListener('click', e => { const b = e.target.closest('.mk'); if (b) { e.stopPropagation(); scrollToProg(markerProg(meshes[+b.dataset.n]), true); } });
  let dragging = false;
  track.addEventListener('pointerdown', e => { if (e.target.closest('.mk')) return; dragging = true; track.setPointerCapture(e.pointerId); scrollToProg(progFromX(e.clientX)); });
  track.addEventListener('pointermove', e => { if (dragging) scrollToProg(progFromX(e.clientX)); });
  track.addEventListener('pointerup', () => dragging = false);
  track.addEventListener('keydown', e => {
    const r = stage.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const ps = meshes.map(markerProg);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const fwd = (e.key === 'ArrowRight') !== (document.documentElement.dir === 'rtl');
      const nx = fwd ? ps.find(x => x > p + .005) : [...ps].reverse().find(x => x < p - .005);
      if (nx !== undefined) scrollToProg(nx, true);
    }
  });

  const intro = document.getElementById('intro'), np = document.getElementById('nowPlaying');
  const npKind = document.getElementById('npKind'), npTitle = document.getElementById('npTitle'), npSub = document.getElementById('npSub');
  const mouse = new T.Vector2(), pointer = new T.Vector2(9, 9), ray = new T.Raycaster();
  let camZ = 7, hovered = null, down = null, current = null;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    mouse.copy(pointer);
  });
  canvas.addEventListener('pointerleave', () => pointer.set(9, 9));
  canvas.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
  canvas.addEventListener('pointerup', e => {
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6 && hovered) {
      const s = hovered.userData.s; openProject(s.p.id, s.i);
    }
    down = null;
  });

  const clock = new T.Clock();
  (function tick() {
    const tt = clock.getElapsedTime();
    const r = stage.getBoundingClientRect();
    if (r.bottom < 0 || !viewer.hidden) { meshes.forEach(m => m.userData.video && !m.userData.video.paused && m.userData.video.pause()); requestAnimationFrame(tick); return; }
    const prog = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    camZ += (7 + prog * span - camZ) * 0.08;
    camera.position.set(camera.position.x + (mouse.x * 0.9 - camera.position.x) * 0.05,
                        camera.position.y + (mouse.y * 0.5 - camera.position.y) * 0.05, camZ);
    camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, camZ - 10);

    intro.style.opacity = Math.max(0, 1 - prog * 14);
    intro.style.transform = `translateY(${-prog * 260}px)`;
    intro.style.pointerEvents = prog > 0.05 ? 'none' : '';

    const vis = (camZ - 7) / span; // where the camera actually is
    playhead.style.insetInlineStart = (vis * 100).toFixed(2) + '%';
    track.setAttribute('aria-valuenow', Math.round(vis * 100));
    const fr = Math.round(vis * 60 * 25); // a 60-second "edit" at 25 fps
    tc.textContent = `00:00:${String(Math.floor(fr / 25)).padStart(2, '0')}:${String(fr % 25).padStart(2, '0')}`;

    ray.setFromCamera(pointer, camera);
    const hit = viewer.hidden ? ray.intersectObjects(meshes)[0] : null;
    hovered = hit ? hit.object : null;
    canvas.classList.toggle('hovering', !!hovered);
    if (cursor && !cursor.hidden && pointer.x < 2) cursor.classList.toggle('is-play', !!hovered);

    let nearest = null, nd = 1e9;
    meshes.forEach(m => {
      const u = m.userData, d = camZ - u.base.z;
      if (d > -2 && d < 22) wake(m);
      m.position.y = u.base.y + Math.sin(tt * 0.6 + u.seed) * 0.12;
      m.rotation.y = Math.sin(tt * 0.3 + u.seed) * 0.18 - u.base.x * 0.06;
      m.rotation.x = Math.sin(tt * 0.25 + u.seed) * 0.05;
      u.hover += ((m === hovered ? 1 : 0) - u.hover) * 0.15;
      m.scale.setScalar(1 + u.hover * 0.08);
      m.material.uniforms.uHover.value = u.hover;
      const since = performance.now() - screensOnAt - u.delay;
      const power = since < 0 ? 0 : since < 220 ? (Math.random() > .45 ? 1 : .15) : 1;
      const fog = Math.min(1, Math.max(0, (30 - d) / 18));
      m.material.uniforms.uFade.value = Math.min(1, Math.max(0, (d - 0.6) / 1.4)) * power * fog;
      if (u.video) {
        const live = d > 0 && d < 15 && viewer.hidden;
        if (live && u.video.paused) u.video.play().catch(() => {});
        if (!live && !u.video.paused) u.video.pause();
      }
      if (d > 1.5 && d < nd) { nd = d; nearest = m; }
    });
    const show = hovered || (prog > 0.06 && nd < 7 ? nearest : null);
    if (show !== current) {
      current = show;
      if (show) { const s = show.userData.s; npKind.textContent = kindLabel(s.p); npTitle.textContent = P(s.p, 'title'); npSub.textContent = s.p.videos.length > 1 ? P(s.p, 'labels')[s.i] : ''; }
    }
    np.classList.toggle('on', !!current);
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  })();
}
}
