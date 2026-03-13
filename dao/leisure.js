module.exports = {
  getAll(db) {
    return db.prepare('SELECT * FROM leisure_items ORDER BY type, interest DESC, id').all();
  },
  create(db, item) {
    const stmt = db.prepare(`
      INSERT INTO leisure_items (type, name, cover, link, notes, interest)
      VALUES (@type, @name, @cover, @link, @notes, @interest)
    `);
    const info = stmt.run(item);
    return { ...item, id: Number(info.lastInsertRowid) };
  },
  update(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE leisure_items SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  remove(db, id) {
    db.prepare('DELETE FROM leisure_items WHERE id = ?').run(id);
  },
};
