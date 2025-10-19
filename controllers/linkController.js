const Link = require("../models/linkModel");


function create(req, res) {
    const topicId = req.body.topic_id;
    const url = req.body.url;
    Link.createLink(topicId, url);
    res.redirect(`/topics/${topicId}/links`);
}

function update(req, res) {
    const linkId = req.params.id;
    const url = req.body.url;
    Link.updateLink(linkId, url);

    const topicId = Link.getTopicId(linkId);
    res.redirect(`/topics/${topicId}/links`);
}

function remove(req, res) {
    const linkId = req.params.id;
    const topicId = Link.getTopicId(linkId);

    Link.deleteLink(linkId);
    res.redirect(`/topics/${topicId}/links`);
}

function vote(req, res) {
    const linkId = req.params.id;
    const topicId = Link.getTopicId(linkId);

    Link.voteLink(linkId);
    res.redirect(`/topics/${topicId}/links`);
}

module.exports = { create, update, remove, vote };
