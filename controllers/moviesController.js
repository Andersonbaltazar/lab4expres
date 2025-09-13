const movies = [];

const crear = (req, res) => {
    res.render('crear', { title: 'Agregar Película' });
};

const saveMovie = (req, res) => {
    const { titulo, director, anio, genero, sinopsis } = req.body;
    movies.push({ titulo, director, anio, genero, sinopsis });
    res.redirect('/movies');
};

const lista = (req, res) => {
    res.render('lista', { title: 'Lista de Películas', movies });
};

const moviesController = {
    crear,
    saveMovie,
    lista
};

module.exports = moviesController;