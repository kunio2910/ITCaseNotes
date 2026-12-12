const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

function loadPlaywright() {
  for (const name of ['playwright', '/opt/codex/cua_node/lib/node_modules/playwright']) {
    try { return require(name); } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
    }
  }
  throw new Error('Install Playwright or use the provisioned Cloud browser test runtime.');
}

const { chromium } = loadPlaywright();
const repo = path.resolve(__dirname, '..');
const origin = 'https://itcn.test';
const timestamp = '2026-12-11T09:00:00+07:00';
const clone = value => JSON.parse(JSON.stringify(value));

function fixtures() {
  return {
    cases: new Map([
      ['case-printer', {
        id: 'case-printer', title: 'Không in được qua mạng LAN', category: 'Máy in',
        status: 'Đang xác minh', device: 'HP LaserJet M404dn', os: 'Windows 11',
        symptoms: 'Không tìm thấy máy in sau khi đổi IP.', cause: 'Cổng TCP/IP cũ.',
        resolution: 'Kiểm tra địa chỉ IP.\nCập nhật cổng TCP/IP.\nIn trang thử.',
        commands: 'Get-PrinterPort', result: '', tags: ['TCP/IP'], favorite: false,
        verifiedAt: timestamp, attachments: [], createdAt: timestamp, updatedAt: timestamp, deleted: false
      }],
      ['case-outlook', {
        id: 'case-outlook', title: 'Outlook yêu cầu đăng nhập', category: 'Microsoft 365',
        status: 'Đã xử lý', device: 'Outlook', os: 'Windows 11', symptoms: 'Đăng nhập lặp lại.',
        cause: '', resolution: 'Kiểm tra tài khoản.', commands: '', result: '', tags: [],
        favorite: false, attachments: [], createdAt: timestamp, updatedAt: timestamp, deleted: false
      }]
    ]),
    notes: new Map([
      ['note-spooler', makeNote('note-spooler', 'note', 'Kiểm tra Print Spooler', 'Get-Service Spooler')],
      ['knowledge-dns', makeNote('knowledge-dns', 'knowledge', 'Hướng dẫn kiểm tra DNS', 'Xác minh DNS trước khi đổi cấu hình.')],
      ['message-maintenance', {
        ...makeNote('message-maintenance', 'message', 'Thông báo bảo trì',
          '<p>Xin chào {Tên người nhận}, bảo trì {Thiết bị} lúc {Thời gian}.</p>'),
        messageGroup: 'Bảo trì', pinned: false
      }],
      ['message-received', {
        ...makeNote('message-received', 'message', 'Tiếp nhận yêu cầu', 'IT đã nhận yêu cầu hỗ trợ.'),
        messageGroup: 'Hỗ trợ', pinned: false
      }]
    ]),
    categories: new Set(['Windows', 'Máy in', 'Microsoft 365', 'Mạng / Internet', 'Khác']),
    failAll: false,
    failWrites: false,
    requests: []
  };
}

function makeNote(id, kind, title, content) {
  return {id, kind, title, content, category: 'Windows', noteName: title, commands: '',
    result: '', tags: [], favorite: false, attachments: [], createdAt: timestamp,
    updatedAt: timestamp, deleted: false};
}

// Model the existing Sheet schema. Extended fields must survive through metadata.
function sheetItem(item) {
  const fields = ['id', 'title', 'category', 'status', 'device', 'os', 'symptoms', 'cause',
    'resolution', 'commands', 'result', 'tags', 'favorite', 'attachments', 'createdAt',
    'updatedAt', 'deleted', 'noteName', 'content'];
  return Object.fromEntries(fields.filter(key => key in item).map(key => [key, clone(item[key])]));
}

async function createHarness(browser, options = {}) {
  const context = await browser.newContext({viewport: options.viewport || {width: 1440, height: 1000}, acceptDownloads: true});
  const cloud = fixtures();
  Object.assign(cloud, options.cloud || {});
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  if (options.initialStorage) await page.addInitScript(seed => {
    if (sessionStorage.getItem('itcn-test-storage-seeded')) return;
    for (const [key, value] of Object.entries(seed)) localStorage.setItem(key, JSON.stringify(value));
    sessionStorage.setItem('itcn-test-storage-seeded', 'true');
  }, options.initialStorage);
  await page.addInitScript(() => {
    window.__copiedText = '';
    window.print = () => { document.documentElement.dataset.printRequested = 'true'; };
    Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
      writeText: value => { window.__copiedText = value; return Promise.resolve(); }
    }});
  });
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === 'itcn.test') {
      const requested = decodeURIComponent(url.pathname === '/' ? 'index.html' : url.pathname.slice(1));
      const filename = path.resolve(repo, requested);
      if (!filename.startsWith(repo + path.sep) || !fs.existsSync(filename)) {
        await route.fulfill({status: 404, body: 'Not found'});
        return;
      }
      const extension = path.extname(filename);
      const contentType = {'.html':'text/html; charset=utf-8', '.js':'application/javascript', '.css':'text/css'}[extension] || 'application/octet-stream';
      await route.fulfill({contentType, body: fs.readFileSync(filename)});
      return;
    }
    if (url.hostname !== 'script.google.com') {
      await route.abort('blockedbyclient');
      return;
    }
    const payload = JSON.parse(route.request().postData());
    cloud.requests.push(clone(payload));
    if (cloud.failAll || (cloud.failWrites && payload.action !== 'bootstrap')) {
      await route.fulfill({status: 503, contentType: 'application/json', body: JSON.stringify({ok:false,error:'Simulated service unavailable'})});
      return;
    }
    if (payload.action === 'upsertCase') cloud.cases.set(payload.item.id, sheetItem(payload.item));
    if (payload.action === 'upsertNote') cloud.notes.set(payload.item.id, sheetItem(payload.item));
    if (payload.action === 'upsertCategory') cloud.categories.add(payload.name);
    const data = payload.action === 'bootstrap' ? {
      cases: [...cloud.cases.values()], notes: [...cloud.notes.values()], categories: [...cloud.categories]
    } : {};
    await route.fulfill({contentType:'application/json', body: JSON.stringify({ok:true,data})});
  });
  await page.goto(origin);
  await page.locator('[data-select-case="case-printer"]').first().waitFor();
  return {context, page, cloud, errors};
}

async function waitUntil(predicate, message) {
  const deadline = Date.now() + 7000;
  while (!predicate()) {
    if (Date.now() > deadline) throw new Error(message);
    await new Promise(resolve => setTimeout(resolve, 40));
  }
}

async function navigate(page, view) {
  const direct = page.locator(`[data-view="${view}"]`).first();
  if (!await direct.isVisible()) await page.locator('[data-ui-action="more"]').click();
  await direct.click();
}

async function editPrinterTitle(page, title) {
  await page.locator('[data-select-case="case-printer"]').first().click();
  await page.locator('[data-action="edit-case"]').click();
  await page.locator('#title').fill(title);
  await page.locator('#case-form [type="submit"]').click();
}

async function pasteImage(page, selector) {
  await page.locator(selector).evaluate(node => {
    const bytes = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg=='), char => char.charCodeAt(0));
    const transfer = new DataTransfer();
    transfer.items.add(new File([bytes], 'clipboard.png', {type:'image/png'}));
    node.dispatchEvent(new ClipboardEvent('paste', {bubbles:true, cancelable:true, clipboardData:transfer}));
  });
}

async function testLegacyMigration(browser) {
  const seed = fixtures();
  const printer = seed.cases.get('case-printer');
  printer.title = 'Case từ dữ liệu cục bộ phiên bản cũ';
  const {context, page, errors} = await createHarness(browser, {
    cloud:{failAll:true},
    initialStorage:{'it-case-notes-v1':{cases:[printer],notes:[],categories:['Máy in','Khác']}}
  });
  try {
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /phiên bản cũ/);
    assert.equal(await page.evaluate(() => localStorage.getItem('it-case-notes-v1')), null);
    await page.reload();
    await page.locator('[data-select-case="case-printer"]').first().waitFor();
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /phiên bản cũ/);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testOfflineQueue(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    cloud.failAll = true;
    await editPrinterTitle(page, 'Máy in đã đổi IP – bản cục bộ 1');
    await page.reload();
    await page.locator('[data-select-case="case-printer"]').first().waitFor();
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /bản cục bộ 1/);
    await editPrinterTitle(page, 'Máy in đã đổi IP – bản cục bộ mới nhất');
    await page.reload();
    await page.locator('[data-select-case="case-printer"]').first().waitFor();
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /mới nhất/);
    assert.equal(cloud.cases.get('case-printer').title, 'Không in được qua mạng LAN');
    cloud.failAll = false;
    await page.reload();
    await waitUntil(() => cloud.cases.get('case-printer').title.includes('mới nhất'), 'Pending edits were not retried after reload');
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /mới nhất/);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testOnlineEventRetry(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await context.setOffline(true);
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    await editPrinterTitle(page, 'Case được ghi khi thiết bị ngoại tuyến');
    assert.equal(cloud.cases.get('case-printer').title, 'Không in được qua mạng LAN');
    await context.setOffline(false);
    await waitUntil(() => cloud.cases.get('case-printer').title === 'Case được ghi khi thiết bị ngoại tuyến', 'The online event must retry edits queued while navigator.onLine was false');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testRemoteDeletion(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    cloud.cases.set('case-printer', {
      id:'case-printer', title:'', category:'', deleted:true,
      createdAt:timestamp, updatedAt:'2030-01-01T00:00:00Z',
      attachments:[{type:'itcn-metadata',version:1,kind:'purged'}]
    });
    await page.reload();
    await page.waitForFunction(() => !document.querySelector('[data-select-case="case-printer"]'));
    assert.equal(await page.locator('[data-select-case="case-printer"]').count(), 0, 'A remote purge must remove a previously cached clean item');
    cloud.failAll = true;
    await page.reload();
    await page.locator('[data-select-case="case-outlook"]').first().waitFor();
    assert.equal(await page.locator('[data-select-case="case-printer"]').count(), 0, 'A remote purge must remain removed from the offline cache');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testActualOfflineShell(browser) {
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    const requested = decodeURIComponent(url.pathname === '/' ? 'index.html' : url.pathname.slice(1));
    const filename = path.resolve(repo, requested);
    if (!filename.startsWith(repo + path.sep) || !fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }
    const contentType = {'.html':'text/html; charset=utf-8', '.js':'application/javascript', '.css':'text/css'}[path.extname(filename)] || 'application/octet-stream';
    response.writeHead(200, {'Content-Type':contentType, 'Cache-Control':'no-cache'});
    response.end(fs.readFileSync(filename));
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const context = await browser.newContext({viewport:{width:1280,height:900}, serviceWorkers:'allow'});
  try {
    const cloud = fixtures();
    await context.route('https://script.google.com/**', route => cloud.failAll
      ? route.abort('internetdisconnected')
      : route.fulfill({contentType:'application/json',body:JSON.stringify({ok:true,data:{
        cases:[...cloud.cases.values()],notes:[...cloud.notes.values()],categories:[...cloud.categories]
      }})}));
    await context.route('https://fonts.googleapis.com/**', route => route.abort('blockedbyclient'));
    await context.route('https://fonts.gstatic.com/**', route => route.abort('blockedbyclient'));
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const address = `http://127.0.0.1:${server.address().port}`;
    await page.goto(address);
    await page.locator('[data-select-case="case-printer"]').first().waitFor();
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    cloud.failAll = true;
    await context.setOffline(true);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('[data-select-case="case-printer"]').first().waitFor();
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /Không in được qua mạng LAN/);
    assert.equal(await page.locator('.workspace-header [data-action="add-case"]').isVisible(), true);
    await navigate(page, 'messages');
    assert.equal(await page.locator('.notebook').count(), 2, 'The cached shell must execute navigation and display locally cached data offline');
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
  }
}

async function testImportReplacesPendingEdits(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    cloud.failWrites = true;
    await editPrinterTitle(page, 'Thay đổi chưa đồng bộ cần được thay bằng backup');
    await navigate(page, 'settings');
    const backup = {
      cases:[{...fixtures().cases.get('case-printer'), title:'Nội dung từ bản sao lưu cũ', updatedAt:'2000-01-01T00:00:00Z'}],
      categories:['Máy in', 'Khác']
    };
    await page.locator('#settings-import').setInputFiles({name:'older-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});
    await page.locator('.toast').filter({hasText:'Đã khôi phục'}).waitFor();
    await navigate(page, 'cases');
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /bản sao lưu cũ/);
    assert.equal(await page.locator('[data-select-case="case-outlook"]').count(), 0, 'Restoring a backup replaces the local snapshot');
    cloud.failWrites = false;
    await page.reload();
    await waitUntil(() => cloud.cases.get('case-printer').title === 'Nội dung từ bản sao lưu cũ', 'Import must replace queued edits with the intentionally restored older content');
    assert.match(await page.locator('[data-select-case="case-printer"]').first().textContent(), /bản sao lưu cũ/);
    assert.ok(new Date(cloud.cases.get('case-printer').updatedAt).getFullYear() > 2000);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testConcurrentTabs(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    const second = await context.newPage();
    second.on('pageerror', error => errors.push(error.message));
    await second.goto(origin);
    await second.locator('[data-select-case="case-outlook"]').first().waitFor();
    cloud.failWrites = true;
    await page.locator('[data-select-case="case-printer"]').first().click();
    await page.locator('[data-action="edit-case"]').click();
    await page.locator('#title').fill('Máy in chỉnh sửa từ tab thứ nhất');
    await second.locator('[data-select-case="case-outlook"]').first().click();
    await second.locator('[data-action="edit-case"]').click();
    await second.locator('#title').fill('Outlook chỉnh sửa từ tab thứ hai');
    await Promise.all([
      page.locator('#case-form [type="submit"]').click(),
      second.locator('#case-form [type="submit"]').click()
    ]);
    await page.reload();
    await second.reload();
    for (const tab of [page, second]) {
      await tab.locator('[data-select-case="case-printer"]').first().waitFor();
      assert.match(await tab.locator('[data-select-case="case-printer"]').first().textContent(), /tab thứ nhất/);
      assert.match(await tab.locator('[data-select-case="case-outlook"]').first().textContent(), /tab thứ hai/);
    }
    cloud.failWrites = false;
    await context.setOffline(true);
    await context.setOffline(false);
    await waitUntil(() => cloud.cases.get('case-printer').title.includes('tab thứ nhất') && cloud.cases.get('case-outlook').title.includes('tab thứ hai'), 'Both tabs must retain and retry their pending edits');
    await page.waitForFunction(() => {
      const workspace = JSON.parse(localStorage.getItem('it-case-notes-workspace-v2') || '{}');
      return workspace.pendingSync?.length === 0;
    });
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testStorageFailurePreservesDraft(browser) {
  const {context, page, errors} = await createHarness(browser);
  try {
    await page.evaluate(() => {
      const setItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function(key, value) {
        if (key === 'it-case-notes-workspace-v2') throw new DOMException('Simulated storage full', 'QuotaExceededError');
        return setItem.call(this, key, value);
      };
    });
    await editPrinterTitle(page, 'Nội dung vẫn giữ trong bản nháp khi bộ nhớ đầy');
    await page.locator('.sync-status[data-state="error"]').waitFor();
    assert.match(await page.locator('.sync-label').textContent(), /Chưa lưu/);
    const resume = page.locator('.resume-card').filter({hasText:'Nội dung vẫn giữ trong bản nháp khi bộ nhớ đầy'});
    assert.equal(await resume.locator('[data-ui-action="resume-draft"]').count(), 1, 'A failed local save must preserve the recoverable draft');
    await resume.locator('[data-ui-action="resume-draft"]').click();
    assert.equal(await page.locator('#title').inputValue(), 'Nội dung vẫn giữ trong bản nháp khi bộ nhớ đầy');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testCaseDraft(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await page.locator('[data-action="add-case"]').first().click();
    await page.locator('#title').fill('Bản nháp cần khôi phục');
    await page.locator('#symptoms').fill('Nội dung đang ghi chưa hoàn thành.');
    await page.reload();
    const resume = page.locator('[data-ui-action="resume-draft"]').first();
    await resume.waitFor();
    await resume.click();
    assert.equal(await page.locator('#title').inputValue(), 'Bản nháp cần khôi phục');
    assert.match(await page.locator('#symptoms').textContent(), /đang ghi/);
    await page.locator('#case-form [type="submit"]').click();
    await waitUntil(() => [...cloud.cases.values()].some(item => item.title === 'Bản nháp cần khôi phục'), 'Saving a recovered draft did not sync');
    await page.reload();
    await page.locator('[data-select-case]').first().waitFor();
    assert.equal(await page.locator('[data-ui-action="resume-draft"]').count(), 0, 'Saving must clear the corresponding draft');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testQuickCapture(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await page.locator('[data-ui-action="quick-case"]').first().click();
    await page.locator('#quick-title').fill('Case ghi nhanh có ảnh');
    await page.locator('#quick-description').fill('Ghi nhận sự cố ngay khi hỗ trợ.');
    await pasteImage(page, '#quick-description');
    await page.waitForFunction(() => document.querySelector('#quick-case-form img'));
    await page.reload();
    await page.locator('[data-ui-action="resume-draft"]').first().click();
    assert.equal(await page.locator('#quick-title').inputValue(), 'Case ghi nhanh có ảnh');
    assert.match(await page.locator('#quick-description').inputValue(), /Ghi nhận sự cố/);
    assert.equal(await page.locator('#quick-case-form img').count(), 1, 'An image remains attached after recovering a quick draft');
    await page.locator('#quick-case-form [type="submit"]').click();
    await waitUntil(() => [...cloud.cases.values()].some(item => item.title === 'Case ghi nhanh có ảnh'), 'Quick case did not save');
    const saved = [...cloud.cases.values()].find(item => item.title === 'Case ghi nhanh có ảnh');
    assert.match(saved.symptoms, /Ghi nhận sự cố/);
    assert.ok(saved.attachments.some(file => file.src?.startsWith('data:image/') || file.data?.startsWith('data:image/') || file.url?.startsWith('data:image/')), 'Pasted image must be retained on the case');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testQuickCapturePreservesOtherDraft(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await page.locator('[data-action="add-case"]').first().click();
    await page.locator('#title').fill('Case dài đang soạn có ảnh');
    await page.locator('#symptoms').fill('Triệu chứng cần tiếp tục ghi sau.');
    await pasteImage(page, '#symptoms');
    await page.waitForFunction(() => document.querySelector('#case-form img'));
    await page.locator('[data-ui-action="quick-case"]').first().click();
    await page.locator('#quick-title').fill('Case ghi nhanh độc lập');
    assert.equal(await page.locator('#quick-case-form img').count(), 0, 'A new quick case must not inherit another draft image');
    await page.locator('#quick-case-form [type="submit"]').click();
    await waitUntil(() => [...cloud.cases.values()].some(item => item.title === 'Case ghi nhanh độc lập'), 'Quick capture did not save');
    await page.reload();
    await page.locator('[data-ui-action="resume-draft"]').first().click();
    assert.equal(await page.locator('#title').inputValue(), 'Case dài đang soạn có ảnh');
    assert.match(await page.locator('#symptoms').textContent(), /tiếp tục ghi/);
    assert.equal(await page.locator('#case-form img').count(), 1, 'Saving a separate quick case must preserve the original draft image');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testMessageDraft(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await navigate(page, 'messages');
    await page.locator('[data-message-action="new"]').click();
    await page.locator('#message-title').fill('Bản nháp lời nhắn');
    await page.locator('#message-group').fill('Nhóm bản nháp');
    await page.locator('#message-content').fill('Nội dung đang viết cần giữ lại.');
    await page.reload();
    await page.locator('[data-ui-action="resume-draft"]').first().click();
    assert.equal(await page.locator('#message-title').inputValue(), 'Bản nháp lời nhắn');
    assert.equal(await page.locator('#message-group').inputValue(), 'Nhóm bản nháp');
    assert.match(await page.locator('#message-content').textContent(), /cần giữ lại/);
    await page.locator('#message-form [type="submit"]').click();
    await waitUntil(() => [...cloud.notes.values()].some(item => item.title === 'Bản nháp lời nhắn'), 'Recovered message draft was not saved');
    await page.reload();
    await page.locator('[data-select-case]').first().waitFor();
    assert.equal(await page.locator('[data-ui-action="resume-draft"]').count(), 0);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testSearch(browser) {
  const {context, page, errors} = await createHarness(browser);
  try {
    await page.keyboard.press('Control+k');
    await page.locator('#global-search').waitFor();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'global-search');
    await page.locator('#global-search').fill('bao tri');
    const message = page.locator('[data-search-message="message-maintenance"]');
    await message.waitFor();
    assert.match(await message.locator('mark').first().textContent(), /bảo trì/i);
    await message.click();
    assert.equal(await page.locator('#message-modal-title').textContent(), 'Thông báo bảo trì');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Control+k');
    await page.locator('#global-search').fill('kiem tra');
    await page.locator('[data-search-filter="type"]').selectOption('knowledge');
    assert.equal(await page.locator('[data-select-note="knowledge-dns"]').count(), 1);
    assert.equal(await page.locator('[data-select-note="note-spooler"]').count(), 0);
    await page.locator('#saved-search-name').fill('Kiến thức kiểm tra');
    await page.locator('#save-search-form [type="submit"]').click();
    await page.locator('[data-reset-search]').click();
    await page.locator('[data-apply-search]').filter({hasText:'Kiến thức kiểm tra'}).click();
    assert.equal(await page.locator('[data-search-filter="type"]').inputValue(), 'knowledge');
    assert.equal(await page.locator('#global-search').inputValue(), 'kiem tra');
    await page.reload();
    await page.keyboard.press('Control+k');
    assert.equal(await page.locator('[data-apply-search]').filter({hasText:'Kiến thức kiểm tra'}).count(), 1);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testMessageLibrary(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await navigate(page, 'messages');
    await page.locator('#message-group-filter').selectOption('Bảo trì');
    assert.equal(await page.locator('.notebook').count(), 1);
    assert.match(await page.locator('.notebook').textContent(), /Thông báo bảo trì/);
    await page.locator('#message-group-filter').selectOption('');
    await page.locator('[data-message-action="pin"][data-message-id="message-received"]').click();
    assert.equal(await page.locator('.notebook').first().locator('[data-message-action="open"]').getAttribute('data-message-id'), 'message-received');
    await page.locator('[data-message-layout="list"]').click();
    assert.equal(await page.locator('.notebook-grid.notebook-list').count(), 1);
    await page.locator('#message-search').fill('bao tri');
    assert.equal(await page.locator('.notebook').count(), 1);
    await page.locator('[data-message-action="copy"][data-message-id="message-maintenance"]').click();
    await page.locator('#message-template-form').waitFor();
    await page.locator('[data-message-variable="Tên người nhận"]').fill('Anh Minh');
    await page.locator('[data-message-variable="Thiết bị"]').fill('máy chủ ERP');
    await page.locator('[data-message-variable="Thời gian"]').fill('20 giờ thứ Sáu');
    assert.match(await page.locator('.message-template-preview').textContent(), /Anh Minh/);
    await page.locator('#message-template-form [type="submit"]').click();
    assert.equal(await page.evaluate(() => window.__copiedText), 'Xin chào Anh Minh, bảo trì máy chủ ERP lúc 20 giờ thứ Sáu.');
    await waitUntil(() => cloud.notes.get('message-received').attachments.some(file => file.type === 'itcn-metadata' && file.pinned), 'Pinned state did not reach metadata');
    await page.reload();
    await navigate(page, 'messages');
    assert.equal(await page.locator('.notebook-grid.notebook-list').count(), 1);
    assert.equal(await page.locator('[data-message-action="pin"][data-message-id="message-received"]').getAttribute('aria-pressed'), 'true');
    await page.locator('#message-group-filter').selectOption('Hỗ trợ');
    assert.equal(await page.locator('.notebook').count(), 1);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testProgressHistoryAndExport(browser) {
  const {context, page, cloud, errors} = await createHarness(browser);
  try {
    await page.locator('[data-select-case="case-printer"]').first().click();
    const steps = page.locator('#case-detail-panel .steps input[data-step-key]');
    assert.equal(await steps.count(), 3);
    await steps.nth(0).check();
    await page.locator('.workflow-panel summary').filter({hasText:'Nhật ký xử lý'}).click();
    await page.locator('#work-log-note').fill('Đã cập nhật cổng TCP/IP');
    await page.locator('#work-log-result').fill('Máy in nhận kết nối, cần in trang thử.');
    await page.locator('[data-work-log-form="case-printer"] [type="submit"]').click();
    await waitUntil(() => cloud.cases.get('case-printer').attachments.some(file => file.type === 'itcn-metadata' && file.workLog?.length), 'Work log did not sync');
    await page.reload();
    await page.locator('[data-select-case="case-printer"]').first().click();
    assert.equal(await page.locator('#case-detail-panel .steps input[data-step-key]').first().isChecked(), true);
    await page.locator('.workflow-panel summary').filter({hasText:'Nhật ký xử lý'}).click();
    assert.match(await page.locator('.work-log-list').textContent(), /cần in trang thử/);
    await editPrinterTitle(page, 'Case máy in sau khi sửa nội dung');
    await page.locator('.workflow-panel summary').filter({hasText:'Lịch sử chỉnh sửa'}).click();
    const revision = page.locator('.revision-preview').first();
    await revision.locator('summary').click();
    assert.match(await revision.textContent(), /Không in được qua mạng LAN/);
    page.once('dialog', dialog => dialog.accept());
    await revision.locator('[data-restore-revision]').click();
    assert.equal(await page.locator('#case-detail-panel h2').textContent(), 'Không in được qua mạng LAN');
    assert.equal(await page.locator('#case-detail-panel .steps input[data-step-key]').first().isChecked(), true);
    await page.locator('[data-export-guide="case-printer"]').click();
    await page.locator('[name="guide-section"][value="commands"]').uncheck();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#guide-export-form [name="format"][value="markdown"]').click();
    const download = await downloadPromise;
    const markdown = fs.readFileSync(await download.path(), 'utf8');
    assert.match(markdown, /Không in được qua mạng LAN/);
    assert.match(markdown, /Kiểm tra địa chỉ IP/);
    assert.doesNotMatch(markdown, /Get-PrinterPort/);
    await page.locator('[data-export-guide="case-printer"]').click();
    await page.locator('[name="guide-section"][value="content"]').uncheck();
    await page.locator('[name="guide-section"][value="workLog"]').check();
    await page.locator('#guide-export-form [name="format"][value="print"]').click();
    await page.waitForFunction(() => document.querySelector('#guide-print-frame')?.contentDocument?.documentElement?.dataset.printRequested === 'true');
    const printText = await page.frameLocator('#guide-print-frame').locator('body').textContent();
    assert.match(printText, /Get-PrinterPort/);
    assert.match(printText, /cần in trang thử/);
    assert.doesNotMatch(printText, /Cổng TCP\/IP cũ/);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function testMobile(browser) {
  const {context, page, errors} = await createHarness(browser, {viewport:{width:390,height:844}});
  try {
    const visibleNav = await page.locator('.sidebar .nav [data-view]').evaluateAll(nodes => nodes.filter(node => node.getClientRects().length).length);
    assert.ok(visibleNav <= 4, 'Mobile navigation should expose at most four core destinations');
    await page.locator('[data-ui-action="more"]').click();
    await page.locator('[data-view="settings"]').first().click();
    await page.locator('[data-ui-action="more"]').click();
    await page.locator('[data-view="cases"]').first().click();
    assert.ok(await page.locator('[data-action="add-case"], [data-ui-action="quick-case"]').first().isVisible(), 'Creation stays available on the case list');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await navigate(page, 'messages');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

async function main() {
  const options = {headless:true};
  if (fs.existsSync('/usr/bin/chromium')) options.executablePath = '/usr/bin/chromium';
  const browser = await chromium.launch(options);
  const scenarios = [
    ['legacy local data migration while offline', testLegacyMigration],
    ['offline cache and persistent latest-write retry', testOfflineQueue],
    ['online event retries edits created while device was offline', testOnlineEventRetry],
    ['remote purge removes a cached clean item permanently', testRemoteDeletion],
    ['actual HTTP app shell reloads offline through service worker', testActualOfflineShell],
    ['older backup replaces pending edits with restored content', testImportReplacesPendingEdits],
    ['concurrent tabs retain and retry independent edits', testConcurrentTabs],
    ['storage failure preserves drafts and reports an error', testStorageFailurePreservesDraft],
    ['draft recovery and successful-save cleanup', testCaseDraft],
    ['message draft recovery with group and rich content', testMessageDraft],
    ['global search, accent highlighting and saved filters', testSearch],
    ['message groups, pinned state and template variables', testMessageLibrary],
    ['persistent progress, work log, revision restore and Markdown export', testProgressHistoryAndExport],
    ['quick capture with clipboard image', testQuickCapture],
    ['quick capture preserves another draft and its attachments', testQuickCapturePreservesOtherDraft],
    ['mobile navigation and overflow', testMobile]
  ];
  const filter = process.argv[2];
  const tests = filter ? scenarios.filter(([name]) => name.includes(filter)) : scenarios;
  try {
    assert.ok(tests.length, 'The scenario filter must match at least one test');
    for (const [name, run] of tests) {
      await run(browser);
      console.log(`PASS ${name}`);
    }
    console.log(`PASS ${tests.length} development feature scenarios`);
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
