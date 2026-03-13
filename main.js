const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { initDb } = require('./db');
const { seedIfNeeded } = require('./seed');

// DAO imports
const tasksDao = require('./dao/tasks');
const billsDao = require('./dao/bills');
const subscriptionsDao = require('./dao/subscriptions');
const transactionsDao = require('./dao/transactions');
const braindumpDao = require('./dao/braindump');
const projectsDao = require('./dao/projects');
const ideasDao = require('./dao/ideas');
const leisureDao = require('./dao/leisure');
const readerDao = require('./dao/reader');

let mainWindow;
let db;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    icon: path.join(__dirname, 'assets', 'App-Icon.png'),
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'pages', 'index.html'));
}

function registerIpcHandlers() {
  // -- Tasks --
  ipcMain.handle('tasks:getAll', () => tasksDao.getAll(db));
  ipcMain.handle('tasks:create', (e, task) => tasksDao.create(db, task));
  ipcMain.handle('tasks:update', (e, id, data) => tasksDao.update(db, id, data));
  ipcMain.handle('tasks:delete', (e, id) => tasksDao.remove(db, id));
  ipcMain.handle('tasks:reorder', (e, ids) => tasksDao.reorder(db, ids));

  // -- Bills --
  ipcMain.handle('bills:getAll', () => billsDao.getAll(db));
  ipcMain.handle('bills:create', (e, bill) => billsDao.create(db, bill));
  ipcMain.handle('bills:update', (e, id, data) => billsDao.update(db, id, data));
  ipcMain.handle('bills:delete', (e, id) => billsDao.remove(db, id));
  ipcMain.handle('bills:togglePaid', (e, id) => billsDao.togglePaid(db, id));

  // -- Subscriptions --
  ipcMain.handle('subscriptions:getAll', () => subscriptionsDao.getAll(db));
  ipcMain.handle('subscriptions:create', (e, sub) => subscriptionsDao.create(db, sub));
  ipcMain.handle('subscriptions:update', (e, id, data) => subscriptionsDao.update(db, id, data));
  ipcMain.handle('subscriptions:delete', (e, id) => subscriptionsDao.remove(db, id));

  // -- Transactions --
  ipcMain.handle('transactions:getAll', () => transactionsDao.getAll(db));
  ipcMain.handle('transactions:create', (e, tx) => transactionsDao.create(db, tx));
  ipcMain.handle('transactions:update', (e, id, data) => transactionsDao.update(db, id, data));
  ipcMain.handle('transactions:delete', (e, id) => transactionsDao.remove(db, id));

  // -- Brain Dump --
  ipcMain.handle('braindump:getAll', () => braindumpDao.getAll(db));
  ipcMain.handle('braindump:create', (e, note) => braindumpDao.create(db, note));
  ipcMain.handle('braindump:update', (e, id, data) => braindumpDao.update(db, id, data));
  ipcMain.handle('braindump:delete', (e, id) => braindumpDao.remove(db, id));
  ipcMain.handle('braindump:updateChecklistItem', (e, itemId, done) => braindumpDao.updateChecklistItem(db, itemId, done));

  // -- Projects --
  ipcMain.handle('projects:getAll', () => projectsDao.getAll(db));
  ipcMain.handle('projects:create', (e, p) => projectsDao.create(db, p));
  ipcMain.handle('projects:update', (e, id, data) => projectsDao.update(db, id, data));
  ipcMain.handle('projects:delete', (e, id) => projectsDao.remove(db, id));
  ipcMain.handle('projects:addTodo', (e, projectId, todo) => projectsDao.addTodo(db, projectId, todo));
  ipcMain.handle('projects:updateTodo', (e, todoId, data) => projectsDao.updateTodo(db, todoId, data));
  ipcMain.handle('projects:deleteTodo', (e, todoId) => projectsDao.deleteTodo(db, todoId));
  ipcMain.handle('projects:addImage', (e, projectId, url) => projectsDao.addImage(db, projectId, url));
  ipcMain.handle('projects:deleteImage', (e, imageId) => projectsDao.deleteImage(db, imageId));
  ipcMain.handle('projects:addVideo', (e, projectId, url) => projectsDao.addVideo(db, projectId, url));
  ipcMain.handle('projects:deleteVideo', (e, videoId) => projectsDao.deleteVideo(db, videoId));
  ipcMain.handle('projects:addLink', (e, projectId, link) => projectsDao.addLink(db, projectId, link));
  ipcMain.handle('projects:deleteLink', (e, linkId) => projectsDao.deleteLink(db, linkId));
  ipcMain.handle('projects:updateCanvasText', (e, projectId, text) => projectsDao.updateCanvasText(db, projectId, text));

  // -- Ideas --
  ipcMain.handle('ideas:getAll', () => ideasDao.getAll(db));
  ipcMain.handle('ideas:create', (e, idea) => ideasDao.create(db, idea));
  ipcMain.handle('ideas:update', (e, id, data) => ideasDao.update(db, id, data));
  ipcMain.handle('ideas:delete', (e, id) => ideasDao.remove(db, id));
  ipcMain.handle('ideas:getImages', () => ideasDao.getImages(db));
  ipcMain.handle('ideas:createImage', (e, img) => ideasDao.createImage(db, img));
  ipcMain.handle('ideas:updateImage', (e, id, data) => ideasDao.updateImage(db, id, data));
  ipcMain.handle('ideas:deleteImage', (e, id) => ideasDao.deleteImage(db, id));
  ipcMain.handle('ideas:getConnections', () => ideasDao.getConnections(db));
  ipcMain.handle('ideas:createConnection', (e, conn) => ideasDao.createConnection(db, conn));
  ipcMain.handle('ideas:deleteConnection', (e, fromId, toId) => ideasDao.deleteConnection(db, fromId, toId));

  // -- Leisure --
  ipcMain.handle('leisure:getAll', () => leisureDao.getAll(db));
  ipcMain.handle('leisure:create', (e, item) => leisureDao.create(db, item));
  ipcMain.handle('leisure:update', (e, id, data) => leisureDao.update(db, id, data));
  ipcMain.handle('leisure:delete', (e, id) => leisureDao.remove(db, id));

  // -- Reader --
  ipcMain.handle('reader:getArticles', () => readerDao.getArticles(db));
  ipcMain.handle('reader:createArticle', (e, a) => readerDao.createArticle(db, a));
  ipcMain.handle('reader:updateArticle', (e, id, data) => readerDao.updateArticle(db, id, data));
  ipcMain.handle('reader:deleteArticle', (e, id) => readerDao.deleteArticle(db, id));
  ipcMain.handle('reader:getHighlights', (e, articleId) => readerDao.getHighlights(db, articleId));
  ipcMain.handle('reader:getAllHighlights', () => readerDao.getAllHighlights(db));
  ipcMain.handle('reader:addHighlight', (e, articleId, text) => readerDao.addHighlight(db, articleId, text));
  ipcMain.handle('reader:removeHighlight', (e, id) => readerDao.removeHighlight(db, id));

  // -- Files --
  ipcMain.handle('files:saveImage', (e, dataUrl, suggestedName) => {
    const fs = require('fs');
    const imagesDir = path.join(app.getPath('userData'), 'images');
    if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

    const matches = dataUrl.match(/^data:image\/(\w+);base64,(.+)$/);
    if (!matches) return null;

    const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
    const buffer = Buffer.from(matches[2], 'base64');
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const filepath = path.join(imagesDir, filename);
    fs.writeFileSync(filepath, buffer);
    return filepath;
  });

  // -- Settings / Seed --
  ipcMain.handle('settings:get', (e, key) => {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key);
    return row ? row.value : null;
  });
  ipcMain.handle('settings:set', (e, key, value) => {
    db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, value);
  });
  ipcMain.handle('seed:clearAll', () => {
    const tables = [
      'tasks', 'bills', 'subscriptions', 'transactions',
      'braindump_checklist_items', 'braindump_notes',
      'project_links', 'project_videos', 'project_images', 'project_todos', 'projects',
      'idea_connections', 'idea_images', 'ideas',
      'leisure_items', 'highlights', 'articles'
    ];
    const txn = db.transaction(() => {
      for (const table of tables) {
        db.prepare(`DELETE FROM ${table}`).run();
      }
      db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('sample_data_cleared', '1')").run();
    });
    txn();
  });
}

app.whenReady().then(() => {
  db = initDb();
  seedIfNeeded(db);
  registerIpcHandlers();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
