const Topic = require("../models/topicModel");
const Link = require("../models/linkModel");

// Listar todos los temas
function listTopics(req, res) {
    const topics = Topic.getAllTopics();
    res.render("index", { topics });
}

// Mostrar formulario para crear un nuevo tema
function showNewForm(req, res) {
    res.render("newTopic");
}

// Crear un nuevo tema
function create(req, res) {
    Topic.createTopic(req.body.title);
    res.redirect("/topics");
}

// Mostrar formulario para editar un tema existente
function showEditForm(req, res) {
    const topic = Topic.getTopicById(req.params.id);
    res.render("editTopic", { topic });
}

// Actualizar un tema
function update(req, res) {
    Topic.updateTopic(req.params.id, req.body.title);
    res.redirect("/topics");
}

// Eliminar un tema
function remove(req, res) {
    Topic.deleteTopic(req.params.id);
    res.redirect("/topics");
}

// Votar un tema
function vote(req, res) {
    Topic.voteTopic(req.params.id);
    res.redirect("/topics");
}

// Mostrar enlaces de un tema
function showLinks(req, res) {
    const topic = Topic.getTopicById(req.params.id);
    const links = Link.getLinksByTopic(req.params.id);
    res.render("newLink", { topic, links });
}

// Exportar todas las funciones
module.exports = { listTopics, showNewForm, create, showEditForm, update, remove, vote, showLinks };
