module.exports = {
  getAll(db) {
    return db.prepare('SELECT * FROM subscriptions ORDER BY day_of_month').all();
  },
  create(db, sub) {
    const stmt = db.prepare(`
      INSERT INTO subscriptions (name, amount, day_of_month)
      VALUES (@name, @amount, @day_of_month)
    `);
    const info = stmt.run(sub);
    return { ...sub, id: Number(info.lastInsertRowid) };
  },
  update(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE subscriptions SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  remove(db, id) {
    db.prepare('DELETE FROM subscriptions WHERE id = ?').run(id);
  },
};
