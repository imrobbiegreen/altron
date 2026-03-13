module.exports = {
  getArticles(db) {
    const articles = db.prepare('SELECT * FROM articles ORDER BY saved_at DESC, id DESC').all();
    return articles.map(a => ({
      ...a,
      highlights: db.prepare('SELECT id, text FROM highlights WHERE article_id = ?').all(a.id),
    }));
  },
  createArticle(db, a) {
    const stmt = db.prepare(`
      INSERT INTO articles (title, source, saved_at, status, content)
      VALUES (@title, @source, @saved_at, @status, @content)
    `);
    const info = stmt.run({
      title: a.title,
      source: a.source || '',
      saved_at: a.saved_at || new Date().toISOString().split('T')[0],
      status: a.status || 'unread',
      content: a.content || '',
    });
    return { ...a, id: Number(info.lastInsertRowid), highlights: [] };
  },
  updateArticle(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE articles SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  deleteArticle(db, id) {
    db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  },

  getHighlights(db, articleId) {
    return db.prepare('SELECT id, text FROM highlights WHERE article_id = ?').all(articleId);
  },
  getAllHighlights(db) {
    return db.prepare(`
      SELECT h.id, h.text, h.article_id, a.title AS article_title, a.source AS article_source
      FROM highlights h JOIN articles a ON h.article_id = a.id
      ORDER BY h.id DESC
    `).all();
  },
  addHighlight(db, articleId, text) {
    const info = db.prepare('INSERT INTO highlights (article_id, text) VALUES (?, ?)').run(articleId, text);
    return { id: Number(info.lastInsertRowid), article_id: articleId, text };
  },
  removeHighlight(db, id) {
    db.prepare('DELETE FROM highlights WHERE id = ?').run(id);
  },
};
