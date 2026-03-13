module.exports = {
  getAll(db) {
    return db.prepare('SELECT * FROM bills ORDER BY due_day').all().map(b => ({
      ...b, paid: !!b.paid
    }));
  },
  create(db, bill) {
    const stmt = db.prepare(`
      INSERT INTO bills (payee, amount, due_day, link, paid, paid_on)
      VALUES (@payee, @amount, @due_day, @link, @paid, @paid_on)
    `);
    const info = stmt.run({ ...bill, paid: bill.paid ? 1 : 0 });
    return { ...bill, id: Number(info.lastInsertRowid) };
  },
  update(db, id, data) {
    if ('paid' in data) data.paid = data.paid ? 1 : 0;
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE bills SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  remove(db, id) {
    db.prepare('DELETE FROM bills WHERE id = ?').run(id);
  },
  togglePaid(db, id) {
    const bill = db.prepare('SELECT paid FROM bills WHERE id = ?').get(id);
    if (!bill) return;
    const newPaid = bill.paid ? 0 : 1;
    const paidOn = newPaid ? new Date().toISOString().split('T')[0] : null;
    db.prepare('UPDATE bills SET paid = ?, paid_on = ? WHERE id = ?').run(newPaid, paidOn, id);
    return { paid: !!newPaid, paidOn };
  },
};
