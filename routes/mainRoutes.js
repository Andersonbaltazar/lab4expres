// routes/mainRoutes.js

const express = require("express");
const router = express.Router();
const mainController = require("../controllers/mainController");
const moviesController = require("../controllers/moviesController"); // Importa el nuevo controlador

// Rutas del controlador principal
router.get("/", mainController.home);
router.get("/about", mainController.about);
router.get("/contact", mainController.contact);
router.post("/contact", mainController.saveContact);
router.get("/admin", mainController.admin);

// Rutas del nuevo controlador de películas
router.get("/crear", moviesController.crear);
router.post("/crear", moviesController.saveMovie);
router.get("/movies", moviesController.lista);

module.exports = router;