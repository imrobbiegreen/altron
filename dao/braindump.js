module.exports = {
  getAll(db) {
    const notes = db.prepare('SELECT * FROM braindump_notes ORDER BY id').all();
    return notes.map(n => {
      const base = { id: n.id, type: n.type, color: n.color, x: n.x, y: n.y };
      switch (n.type) {
        case 'text':
          return { ...base, title: n.title, body: n.body };
        case 'checklist': {
          const items = db.prepare(
            'SELECT id, text, done FROM braindump_checklist_items WHERE note_id = ? ORDER BY sort_order'
          ).all(n.id).map(i => ({ ...i, done: !!i.done }));
          return { ...base, title: n.title, items };
        }
        case 'image':
          return { ...base, url: n.url, caption: n.caption };
        case 'link':
          return { ...base, url: n.link_url, title: n.link_title, description: n.description };
        case 'youtube':
          return { ...base, url: n.youtube_url };
        case 'headline':
          return { ...base, text: n.headline_text };
        default:
          return base;
      }
    });
  },

  create(db, note) {
    const stmt = db.prepare(`
      INSERT INTO braindump_notes (type, color, x, y, title, body, url, caption, link_url, link_title, description, youtube_url, headline_text)
      VALUES (@type, @color, @x, @y, @title, @body, @url, @caption, @link_url, @link_title, @description, @youtube_url, @headline_text)
    `);
    const params = {
      type: note.type, color: note.color || 'amber', x: note.x || 0, y: note.y || 0,
      title: null, body: null, url: null, caption: null,
      link_url: null, link_title: null, description: null,
      youtube_url: null, headline_text: null,
    };
    switch (note.type) {
      case 'text':      params.title = note.title; params.body = note.body; break;
      case 'checklist': params.title = note.title; break;
      case 'image':     params.url = note.url; params.caption = note.caption; break;
      case 'link':      params.link_url = note.url; params.link_title = note.title; params.description = note.description; break;
      case 'youtube':   params.youtube_url = note.url; break;
      case 'headline':  params.headline_text = note.text; break;
    }
    const info = stmt.run(params);
    const id = Number(info.lastInsertRowid);

    if (note.type === 'checklist' && note.items) {
      const itemStmt = db.prepare(
        'INSERT INTO braindump_checklist_items (note_id, text, done, sort_order) VALUES (?, ?, ?, ?)'
      );
      note.items.forEach((item, i) => itemStmt.run(id, item.text, item.done ? 1 : 0, i));
    }

    return { ...note, id };
  },

  update(db, id, data) {
    const note = db.prepare('SELECT type FROM braindump_notes WHERE id = ?').get(id);
    if (!note) return;

    // Always update position and color if provided
    const updates = {};
    if ('x' in data) updates.x = data.x;
    if ('y' in data) updates.y = data.y;
    if ('color' in data) updates.color = data.color;

    switch (note.type) {
      case 'text':
        if ('title' in data) updates.title = data.title;
        if ('body' in data) updates.body = data.body;
        break;
      case 'checklist':
        if ('title' in data) updates.title = data.title;
        if ('items' in data) {
          db.prepare('DELETE FROM braindump_checklist_items WHERE note_id = ?').run(id);
          const itemStmt = db.prepare(
            'INSERT INTO braindump_checklist_items (note_id, text, done, sort_order) VALUES (?, ?, ?, ?)'
          );
          data.items.forEach((item, i) => itemStmt.run(id, item.text, item.done ? 1 : 0, i));
        }
        break;
      case 'image':
        if ('url' in data) updates.url = data.url;
        if ('caption' in data) updates.caption = data.caption;
        break;
      case 'link':
        if ('url' in data) updates.link_url = data.url;
        if ('title' in data) updates.link_title = data.title;
        if ('description' in data) updates.description = data.description;
        break;
      case 'youtube':
        if ('url' in data) updates.youtube_url = data.url;
        break;
      case 'headline':
        if ('text' in data) updates.headline_text = data.text;
        break;
    }

    if (Object.keys(updates).length > 0) {
      const fields = Object.keys(updates).map(k => `${k} = @${k}`).join(', ');
      db.prepare(`UPDATE braindump_notes SET ${fields} WHERE id = @id`).run({ ...updates, id });
    }
  },

  updateChecklistItem(db, itemId, done) {
    db.prepare('UPDATE braindump_checklist_items SET done = ? WHERE id = ?').run(done ? 1 : 0, itemId);
  },

  remove(db, id) {
    db.prepare('DELETE FROM braindump_notes WHERE id = ?').run(id);
  },
};
