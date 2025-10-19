const db = require("./db")

function getAllTopics () {
    return db.prepare("SELECT * FROM topics ORDER BY votes DESC").all();
}

function getTopicById(id) {
    return db.prepare("SELECT * FROM topics WHERE id = ?").get(id);
}

function createTopic(title) {
    return db.prepare("INSERT INTO topics (title) VALUES (?)").run(title);
}

function updateTopic(id, title) {
    return db.prepare("UPDATE topics SET title = ? WHERE id = ?").run(title, id);
}

function deleteTopic(id) {
    return db.prepare("DELETE FROM topics WHERE id = ?").run(id);
}

function voteTopic(id) {
    return db.prepare("UPDATE topics SET votes = votes + 1 WHERE id = ?").run(id);
}

module.exports = { getAllTopics, getTopicById, createTopic, updateTopic, deleteTopic, voteTopic };


