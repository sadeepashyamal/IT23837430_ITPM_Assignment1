const { test, expect } = require('@playwright/test');

/* 
   Neg_Fun_0001
    */

test('Neg_Fun_0001 - Joined Singlish words cause incorrect word segmentation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('mamagedharayanavaa');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();

  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();

  expect(output).not.toContain('මම ගෙදර යනවා');
});

/* 
   Neg_Fun_0002
    */

test('Neg_Fun_0002 - Joined Singlish words cause incorrect word segmentation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('matapaankannaoonee');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();

  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();

  expect(output).not.toContain('මට පාන් කන්න ඕනේ');
});

/* 
   Neg_Fun_0003
    */

test('Neg_Fun_0003 - Long paragraph input causes reduced transliteration accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill(
    'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana, mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();

  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();

  expect(output.length).toBeGreaterThan(0);
  expect(output).not.toContain('කිලෝමීටර් 300');
});

/* 
   Neg_Fun_0004
    */

   test('Neg_Fun_0004 - Line breaks are not consistently preserved in output', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill(
    'api passee\nkathaa karamu'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();

  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();

  expect(output).not.toContain('\n');
});

/* 
   Neg_Fun_0005
    */
test('Neg_Fun_0005 - Numeric time expression causes inconsistent conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('mama ada yanava 2 ta gedara');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('අද දෙකට ගෙදර');
});

/* 
   Neg_Fun_0006
    */
test('Neg_Fun_0006 - Informal abbreviation and typo cause reduced accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('OTP eka evanna danmmma');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('OTP එක එවන්න දැන්ම');
});

/* 
   Neg_Fun_0007
    */
test('Neg_Fun_0007 - Multiple spaces cause formatting inconsistency', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('mama   gampaha    yanavaa');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('මම ගම්පහ යනවා');
});

/* 
   Neg_Fun_0008
    */
test('Neg_Fun_0008 - Slang expressions cause reduced transliteration accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('machan supiri');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('මචන් සුපිරි');
});

/* 
   Neg_Fun_0009
   */
test('Neg_Fun_0009 - Place name causes inconsistent mixed-language handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('mama Delgoda yanna hadhanne');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('මම දෙල්ගොඩ යන්න හදන්නේ');
});

/* 
   Neg_Fun_0010
    */
test('Neg_Fun_0010 - Excessive punctuation and mixed input reduce accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('hadhannaamama!!! Delgoda??? Yanavaa');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('මම දෙල්ගොඩ යන්න හදන්නා');
});

/* 
   Neg_Fun_0011
    */
test('Neg_Fun_0011 - Repeated words and emphasis reduce transliteration accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('hari hari lassaNa athakuru');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('හරි හරි ලස්සන අත්අකුරු');
});

/* 
   Neg_Fun_0012
    */
test('Neg_Fun_0012 - Nonsensical repeated input reduces transliteration accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('ba ba ba dammmana ba');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('බා බා බා දමන්න බෑ');
});

/* 
   Neg_Fun_0013
    */
test('Neg_Fun_0013 - Long informal narrative input causes reduced transliteration accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill(
    'hiitaree puQQchi hindhaa dhennata vitharayi sumaali vathura thibbee, eyaatayi kumaari akkatayi. ara dhennaa venama. thee eka haedhiigana enakota kumaari akkath aehaerilaa. mooniQQ, kumaari akkaa nindhenma kivvaa moniQQ, oyaama siini dhaaganna madhinQQ, sumaali thee eka dhena gaman kivvee aayee paarak yanna baeri nisaa, haemadhaama kumaarita siini madhi, kumaari aeDHAta naegitalaa iDHAgena, kakuul dheka vakutu karagaththaa, iita passee ammaa hadhalaa dhena thee eka vagee eeka bivvaa'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('කුමාරි');
});

/* 
   Neg_Fun_0014
    */
test('Neg_Fun_0014 - Mixed English terms and currency formatting reduce accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('adha Buy karanavaanam oyaage    Computer eke vatinaakama Rs. 11,5343 Discount ekka.');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('රු. 11,5343');
});

/* 
   Neg_Fun_0015
    */
test('Neg_Fun_0015 - Technical terms and numeric units cause reduced accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('oyaage parigaNakaye RAM eka 4 GB dha 8GB dha ?');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('රැම් එක 4 ජීබී ද 8 ජීබී ද');
});

/* 
   Neg_Fun_0016
    */
test('Neg_Fun_0016 - Measurement units and decimal values reduce accuracy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('api kg agaya kiloograeemayakata pavum 2.2 kin vaedi karamu');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).not.toContain('කිලෝග්‍රෑම්');
});