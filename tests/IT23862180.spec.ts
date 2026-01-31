import { test, expect } from '@playwright/test';

// Before each test, navigate to the target website
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
});


// Positive Functional Test Cases for Singlish to Sinhala Translation

test('Pos_Fun_0001', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mama heta gedhara enavaa, oyaa gedhara inNavaadha?');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම හෙට ගෙදර එනවා, ඔයා ගෙදර ඉන්නවාද?');
});

test('Pos_Fun_0002', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('current giyaa nisaa class eka navaththala dhaanna unaa.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('current ගියා නිසා class එක නවත්තල දාන්න උනා.');
});

test('Pos_Fun_0003', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('api heta lectures yamu.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('අපි හෙට lectures යමු.');
});

test('Pos_Fun_0004', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('bus eka late unaa nisaa api office giyee pramaadhayen.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('bus එක late උනා නිසා අපි office ගියේ ප්‍රමාදයෙන්.');
});

test('Pos_Fun_0005', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('oya heta pansal enavaanam, karuNaakarala kalin message karala kiyanna, ehema unoth mata ready venna leesiyi.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ඔය හෙට පන්සල් එනවානම්, කරුණාකරල කලින් message කරල කියන්න, එහෙම උනොත් මට ready වෙන්න ලේසියි.');
});

test('Pos_Fun_0006', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('meeka oyaata theerenavaadha?');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මේක ඔයාට තේරෙනවාද?');
});

test('Pos_Fun_0007', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('oyaa meeka hodhin theerum gaththaa.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ඔයා මේක හොදින් තේරුම් ගත්තා.');
});

test('Pos_Fun_0008', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('meeka hariyata balanna.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මේක හරියට බලන්න.');
});

test('Pos_Fun_0009', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mama oyaata udhav karannee naehae.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම ඔයාට උදව් කරන්නේ නැහැ.');
});

test('Pos_Fun_0010', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('oyaata suBha paethum!');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ඔයාට සුභ පැතුම්!');
});

test('Pos_Fun_0011', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('meeka hodhata paehaedhili karalaa kiyanna.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මේක හොදට පැහැදිලි කරලා කියන්න.');
});

test('Pos_Fun_0012', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mama oyaata udhav karanavaa.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම ඔයාට උදව් කරනවා.');
});

test('Pos_Fun_0013', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('oyaata puluvandha mata message ekak yavanna?');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ඔයාට පුලුවන්ද මට message එකක් යවන්න?');
});

test('Pos_Fun_0014', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('api weekend eka Negombo beach ekata yamu.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('අපි weekend එක Negombo beach එකට යමු.');
});

test('Pos_Fun_0015', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('sorry, mata eeka karanna baehae.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('sorry, මට ඒක කරන්න බැහැ.');
});

test('Pos_Fun_0016', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('adoo mokakdha mee scene eka?');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('අඩෝ මොකක්ද මේ scene එක?');
});

test('Pos_Fun_0017', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('report eka Google Drive ekee upload karanna.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('report එක Google Drive එකේ upload කරන්න.');
});

test('Pos_Fun_0018', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('office ekee printer eka vaeda karanne naehae.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('office එකේ printer එක වැඩ කරන්නේ නැහැ.');
});

test('Pos_Fun_0019', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('government announcement ekata anuva, raajaye siyaluma paasal valata online teaching system ekak introduce karanna thiyenavaa saha ehi palamu adhiyara vashayen teacher training programs pavathvanna krama sudhaanam karamin innavaa kiyalaa news vala saDHahan unaa.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('government announcement එකට අනුව, රාජයෙ සියලුම පාසල් වලට online teaching system එකක් introduce කරන්න තියෙනවා සහ එහි පලමු අදියර වශයෙන් teacher training programs පවත්වන්න ක්‍රම සුදානම් කරමින් ඉන්නවා කියලා news වල සඳහන් උනා.');
});

test('Pos_Fun_0020', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('karuNakaralaa eka poddak paehaedhili karalaa kiyanna');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('කරුණකරලා එක පොඩ්ඩක් පැහැදිලි කරලා කියන්න');
});

test('Pos_Fun_0021', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('machan, poddak idhapan');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මචන්, පොඩ්ඩක් ඉදපන්');
});

test('Pos_Fun_0022', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mama ikmanata enavaa.');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම ඉක්මනට එනවා.');
});

test('Pos_Fun_0023', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('apiofisyannahadhanavaa');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('අපිඔෆිස්යන්නහදනවා');
});

test('Pos_Fun_0024', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('hari lassanayi');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('හරි ලස්සනයි');
});

test('Pos_Fun_0025', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('adoo mokakdha mee scene eka?');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('අඩෝ මොකක්ද මේ scene එක?');
});







// Negative Functional Tes1t Cases for Singlish to Sinhala Translation

test('Neg_Fun_0001', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mam gedh yanwa');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම ගෙදර යනවා');
});

test('Neg_Fun_0002', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('oya kohomd');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ඔයාට කොහොමද?');
});

test('Neg_Fun_0003', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mama enavaa naehae');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම එන්නේ නැහැ.');
});

test('Neg_Fun_0004', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('ayubooan!');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ආයුබෝවන්!');
});

test('Neg_Fun_0005', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('karuna krla eeka dnnd');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('කරුණා කරලා ඒක දාන්නද');
});

test('Neg_Fun_0006', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('ehema krpn bn');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('එහෙම කරපන් බන්');
});

test('Neg_Fun_0007', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mt nidimthyi');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මට නිදිමතයි');
});

test('Neg_Fun_0008', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mama Zoom eka open kalaa now');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මම දැන් Zoom එක open කලා');
});

test('Neg_Fun_0009', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('mtaoyahariymathk');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('මට ඔය හරිය මතකයි');
});

test('Neg_Fun_0010', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('lamayi school giyaa not today');
  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('ලමයි school ගියේ නැහැ today.');
});



//positive ui test cases for singlish to sinhala translation

test('Neg_UI_0001 - Informal mixed-language statement', async ({ page }) => {
  await page.getByPlaceholder('Input Your Singlish Text Here.')
    .fill('api meeting eka heta cancel kalaa');

  await expect(page.locator('div.bg-slate-50').first())
    .toHaveText('අපි හෙට මීටින් එක අත්හිටුවා දාලා ඇත.');
});