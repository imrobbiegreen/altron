module.exports = {
  getAll(db) {
    return db.prepare('SELECT * FROM tasks ORDER BY sort_order, id').all();
  },
  create(db, task) {
    const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM tasks').get().next;
    const stmt = db.prepare(`
      INSERT INTO tasks (name, bucket, status, due_month, due_day, email, notes, sort_order)
      VALUES (@name, @bucket, @status, @due_month, @due_day, @email, @notes, @sort_order)
    `);
    const info = stmt.run({ ...task, sort_order: maxOrder });
    return { ...task, id: Number(info.lastInsertRowid), sort_order: maxOrder };
  },
  update(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE tasks SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  remove(db, id) {
    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  },
  reorder(db, ids) {
    const stmt = db.prepare('UPDATE tasks SET sort_order = ? WHERE id = ?');
    const txn = db.transaction((orderedIds) => {
      orderedIds.forEach((id, i) => stmt.run(i, id));
    });
    txn(ids);
  },
};
