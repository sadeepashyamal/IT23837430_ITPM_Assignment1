const { test, expect } = require('@playwright/test');

/* 
   Pos_Fun_0001
 */
test('Pos_Fun_0001 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('oyaage yahaluvata kohomadha?');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' යහලුවට');
});

/*
   Pos_Fun_0002
    */
test('Pos_Fun_0002 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('oyaata puLuvandha apita meeting ekata yanda dhenna?');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' පුළුවන්ද ');
  expect(output).toContain(' meeting ');
});

/* 
   Pos_Fun_0003
    */
test('Pos_Fun_0003 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill(
    'akke mata adha extra class ekak thiyenavaa mee Zoom meeting eken passe. oyaata puluvandha mata WhatsApp msg ekak dhaanna 12.00 noon passe? Thx!'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' පුළුවන්ද ');
  expect(output).toContain(' WhatsApp ');
  expect(output).toContain(' 12.00 ');
});

/* 
   Pos_UI_0001
    */
test('Pos_UI_0001 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill(
    'man pansal yanavaa'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' පන්සල් ');
});

/* 
   Pos_UI_0002
    */
test('Pos_UI_0002 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('mama  dhanne naenee.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain('   දන්නෙ ');
});

/* 
   Pos_UI_0003
    */
test('Pos_UI_0003 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('oyaa hariyata kiyavalaa naehae.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain('  හරියට ');
});

/* 
   Pos_Fun_0004
    */
test('Pos_Fun_0004 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('hari, mama velaavatama eka    hariyatama karannam.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' හරි ');
  expect(output).toContain(' කරනවා ');
});

/* 
   Pos_Fun_0005
    */
test('Pos_Fun_0005 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('paasal kaalasatahan saamaanYAyen paeya 12ka aakRUthiyak Bhaavithaa karayi (udhaa: 8:00 AM- 3:00 PM )'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' පාසල් ');
  expect(output).toContain(' 12 ');
  expect(output).toContain(' 8:00 ');
  expect(output).toContain(' 3:00 ');
});

/* 
   Pos_Fun_0006
    */
test('Pos_Fun_0006 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('mama iiyee gedhara gihin ovunta aayuboovan kivvaa.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' ගෙදර ');
  expect(output).toContain(' ආයුබෝවන් ');
});

/* 
   Pos_Fun_0007
    */
test('Pos_Fun_0007 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('Teams hari Zoom meeting hari karanna puLuvandha ?'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' පුළුවන්ද ');
  expect(output).toContain(' meeting ');
  expect(output).toContain(' Teams ');
  expect(output).toContain(' Zoom ');
});


/* 
   Pos_Fun_0008
    */
test('Pos_Fun_0008 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('hari vaedee salli madhi kochcharakdha ? Rs.200'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' කොච්චරද ');
  expect(output).toContain(' සල්ලි ');
  expect(output).toContain(' 200 ');
});


/* 
   Pos_Fun_0009
    */
test('Pos_Fun_0009 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('anee okaava maralaa dhaapanko !!'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' අනේ ');
  expect(output).toContain(' මරලා ');
});

/* 
   Pos_Fun_0010
    */
test('Pos_Fun_0010 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill('pahatha pituva shrii lQQkaavee kaDHu mudhun laeyisthugatha karayi. pahatha laeyisthuvata shrii lQQkaavee praviiNa kaDHu naginnan visin maninu labana unnathaaQQsha samaGA gaveeShaNaya aethuLath vee.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' ශ්‍රී ලංකාවේ ');
  expect(output).toContain(' ලැයිස්තුව ');
  expect(output).toContain(' කඩු ');
  expect(output).toContain(' ගවේෂණය ');
});

/* 
   Pos_Fun_0011
    */
test('Pos_Fun_0011 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill(' ela machan! supiri api passeehamba vemu.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' එළ ');
  expect(output).toContain(' පස්සේ ');
  expect(output).toContain(' හම්බ ');
});

/* 
   Pos_Fun_0012
    */
test('Pos_Fun_0012 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill('hari vaedee mata nidhimathayi.');

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain('හරි');
  expect(output).toContain('නිධිමත්');
});

/* 
   Pos_Fun_0013
    */
test('Pos_Fun_0013 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill(' dhadas dhadas gaalaa paandhara koochchiya giyee papuva udin vagee, '
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' ගාලා ');
  expect(output).toContain(' පපුවා ');
  expect(output).toContain(' උඩින් ');
  
});

/* 
   Pos_Fun_0014
    */
test('Pos_Fun_0014 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill(' mama gamata yanna hadhannee oyaa puluvandha maath ekka yanna enna? '
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' පුළුවන්ද ');
  expect(output).toContain(' ගමට ');
  expect(output).toContain(' එක්ක යන්න ');
});

/* 
   Pos_Fun_0015
    */
test('Pos_Fun_0015 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  await page.locator('textarea').fill(
    'palaath sQQvarDhana aDhikaariya kiloomiitar 300k pamaNa vana mahaamaarga aluthin sQQvarDhana karana bava saDHahan kaLeeya.'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain('අධිකාර');
  expect(output).toContain('කිලෝමීටර්');
  expect(output).toContain('මහමාර්ග');
});

/* 
   Pos_Fun_0016
    */
test('Pos_Fun_0016 - Simple sentence conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').fill(' cm saha ml dhekama parimaava maeniimata Bhaavithaa karana eekaka vee'
  );

  const outputLocator = page.locator('div.whitespace-pre-wrap').first();
  await expect(outputLocator).toHaveText(/.+/);

  const output = await outputLocator.innerText();
  expect(output).toContain(' සෙන්ටිමීටර් ');
  expect(output).toContain(' මිලිලීටර් ');
  expect(output).toContain(' භාවිතා ');
});

