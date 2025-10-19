const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const topicRoutes = require("./routes/topicRoutes");
const linkRoutes = require("./routes/linkRoutes");

const app = express();
const PORT = 3000;

//Middlewares
app.use(express.urlencoded({ extended : true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


//Motor de plantillas
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");
app.set("layout", "layout"); // layout.ejs en /views


//Rutas
app.use("/topics", topicRoutes);
app.use("/topics/:topicId/links", linkRoutes);

//Ruta raiz
app.get("/", (req,res) => {
    res.redirect("/topics");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http:/localhost:${PORT}`);
})


