const db = require("./db");

function getLinksByTopic(topic_id) {
  return db.prepare("SELECT * FROM links WHERE topic_id = ? ORDER BY votes DESC").all(topic_id);
}

function createLink(topic_id, url) {
    return db.prepare("INSERT INTO links (topic_id, url) VALUES (?, ?)").run(topic_id, url);
}

function updateLink(id, url) {
    return db.prepare("UPDATE links SET url = ? WHERE id = ?").run(url, id);
}

function deleteLink(id) {
    return db.prepare("DELETE FROM links WHERE id = ?").run(id);
}

function voteLink(id) {
    return db.prepare("UPDATE links SET votes = votes + 1 WHERE id = ?").run(id);
}

function getTopicId(id) {
    const row = db.prepare("SELECT topic_id FROM links WHERE id = ?").get(id);
    return row ? row.topic_id : null;
}

module.exports = { getLinksByTopic, createLink, updateLink, deleteLink, voteLink, getTopicId };
