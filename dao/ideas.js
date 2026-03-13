module.exports = {
  getAll(db) {
    return db.prepare('SELECT * FROM ideas ORDER BY id').all();
  },
  create(db, idea) {
    const stmt = db.prepare('INSERT INTO ideas (name, notes, x, y) VALUES (@name, @notes, @x, @y)');
    const info = stmt.run(idea);
    return { ...idea, id: Number(info.lastInsertRowid) };
  },
  update(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE ideas SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  remove(db, id) {
    db.prepare('DELETE FROM idea_connections WHERE from_id = ? OR to_id = ?').run(id, id);
    db.prepare('DELETE FROM ideas WHERE id = ?').run(id);
  },

  getImages(db) {
    return db.prepare('SELECT * FROM idea_images ORDER BY id').all();
  },
  createImage(db, img) {
    const stmt = db.prepare('INSERT INTO idea_images (url, label, x, y, width) VALUES (@url, @label, @x, @y, @width)');
    const info = stmt.run(img);
    return { ...img, id: Number(info.lastInsertRowid) };
  },
  updateImage(db, id, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE idea_images SET ${fields} WHERE id = @id`).run({ ...data, id });
  },
  deleteImage(db, id) {
    db.prepare('DELETE FROM idea_connections WHERE from_id = ? OR to_id = ?').run(id, id);
    db.prepare('DELETE FROM idea_images WHERE id = ?').run(id);
  },

  getConnections(db) {
    return db.prepare('SELECT * FROM idea_connections ORDER BY id').all();
  },
  createConnection(db, conn) {
    const stmt = db.prepare('INSERT OR IGNORE INTO idea_connections (from_id, from_side, to_id, to_side) VALUES (@from, @fromSide, @to, @toSide)');
    const info = stmt.run(conn);
    return { ...conn, id: Number(info.lastInsertRowid) };
  },
  deleteConnection(db, fromId, toId) {
    db.prepare('DELETE FROM idea_connections WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)').run(fromId, toId, toId, fromId);
  },
};
