module.exports = {
  getAll(db) {
    const projects = db.prepare('SELECT * FROM projects ORDER BY id').all();
    return projects.map(p => ({
      id: p.id,
      name: p.name,
      desc: p.description,
      canvas: {
        text: p.canvas_text || '',
        todos: db.prepare('SELECT id, task, status FROM project_todos WHERE project_id = ? ORDER BY sort_order, id').all(p.id),
        images: db.prepare('SELECT id, url FROM project_images WHERE project_id = ? ORDER BY sort_order, id').all(p.id),
        videos: db.prepare('SELECT id, url FROM project_videos WHERE project_id = ? ORDER BY sort_order, id').all(p.id),
        links: db.prepare('SELECT id, label, url FROM project_links WHERE project_id = ? ORDER BY sort_order, id').all(p.id),
      }
    }));
  },

  create(db, p) {
    const stmt = db.prepare('INSERT INTO projects (name, description) VALUES (@name, @desc)');
    const info = stmt.run(p);
    return { id: Number(info.lastInsertRowid), name: p.name, desc: p.desc, canvas: { text: '', todos: [], images: [], videos: [], links: [] } };
  },

  update(db, id, data) {
    const updates = {};
    if ('name' in data) updates.name = data.name;
    if ('desc' in data) updates.description = data.desc;
    if (Object.keys(updates).length > 0) {
      const fields = Object.keys(updates).map(k => `${k} = @${k}`).join(', ');
      db.prepare(`UPDATE projects SET ${fields} WHERE id = @id`).run({ ...updates, id });
    }
  },

  remove(db, id) {
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  },

  updateCanvasText(db, projectId, text) {
    db.prepare('UPDATE projects SET canvas_text = ? WHERE id = ?').run(text, projectId);
  },

  addTodo(db, projectId, todo) {
    const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM project_todos WHERE project_id = ?').get(projectId).next;
    const info = db.prepare('INSERT INTO project_todos (project_id, task, status, sort_order) VALUES (?, ?, ?, ?)').run(projectId, todo.task, todo.status || 'todo', maxOrder);
    return { id: Number(info.lastInsertRowid), task: todo.task, status: todo.status || 'todo' };
  },
  updateTodo(db, todoId, data) {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ');
    db.prepare(`UPDATE project_todos SET ${fields} WHERE id = @id`).run({ ...data, id: todoId });
  },
  deleteTodo(db, todoId) {
    db.prepare('DELETE FROM project_todos WHERE id = ?').run(todoId);
  },

  addImage(db, projectId, url) {
    const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM project_images WHERE project_id = ?').get(projectId).next;
    const info = db.prepare('INSERT INTO project_images (project_id, url, sort_order) VALUES (?, ?, ?)').run(projectId, url, maxOrder);
    return { id: Number(info.lastInsertRowid), url };
  },
  deleteImage(db, imageId) {
    db.prepare('DELETE FROM project_images WHERE id = ?').run(imageId);
  },

  addVideo(db, projectId, url) {
    const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM project_videos WHERE project_id = ?').get(projectId).next;
    const info = db.prepare('INSERT INTO project_videos (project_id, url, sort_order) VALUES (?, ?, ?)').run(projectId, url, maxOrder);
    return { id: Number(info.lastInsertRowid), url };
  },
  deleteVideo(db, videoId) {
    db.prepare('DELETE FROM project_videos WHERE id = ?').run(videoId);
  },

  addLink(db, projectId, link) {
    const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM project_links WHERE project_id = ?').get(projectId).next;
    const info = db.prepare('INSERT INTO project_links (project_id, label, url, sort_order) VALUES (?, ?, ?, ?)').run(projectId, link.label, link.url, maxOrder);
    return { id: Number(info.lastInsertRowid), label: link.label, url: link.url };
  },
  deleteLink(db, linkId) {
    db.prepare('DELETE FROM project_links WHERE id = ?').run(linkId);
  },
};
