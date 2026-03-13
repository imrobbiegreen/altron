module.exports = {
  getAll(db) {
    return db.prepare('SELECT * FROM transactions ORDER BY date DESC, id DESC').all();
  },
  create(db, tx) {
    const stmt = db.prepare(`
      INSERT INTO transactions (name, amount, date)
      VALUES (@name, @amount, @date)
    `);
    const info = stmt.run(tx);
    return { ...tx, id: Number(info.lastInsertRowid) };
  },
  update(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE transactions SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  remove(db, id) {
    db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
  },
};
