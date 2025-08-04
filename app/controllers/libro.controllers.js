const db = require("../models");
const Libro = db.libros;
const Op = db.Sequelize.Op;

// Crear libro
exports.create = (req, res) => {
  if (!req.body.titulo) {
    res.status(400).send({ message: "El título no puede estar vacío." });
    return;
  }

  const libro = {
    id_libro: req.body.id_libro,
    titulo: req.body.titulo,
    autor: req.body.autor,
    anioPublicacion: req.body.anioPublicacion,
    genero: req.body.genero,
    disponible: req.body.disponible !== undefined ? req.body.disponible : true
  };

  Libro.create(libro)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({ message: err.message || "Error al crear el libro." });
    });
};

// Obtener todos los libros
exports.findAll = (req, res) => {
  Libro.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener un libro por ID
exports.findOne = (req, res) => {
  const id_libro = req.params.id_libro;

  Libro.findByPk(id_libro)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Libro con id=${id_libro} no encontrado.` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Actualizar un libro por ID
exports.update = (req, res) => {
  const id_libro = req.params.id_libro;

  Libro.update(req.body, { where: { id_libro: id_libro } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Libro actualizado correctamente." });
      } else {
        res.send({ message: `No se pudo actualizar el libro con id=${id_libro}.` });
      }
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar un libro por ID
exports.delete = (req, res) => {
  const id_libro = req.params.id_libro;

  Libro.destroy({ where: { id_libro: id_libro } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Libro eliminado correctamente." });
      } else {
        res.send({ message: `No se encontró el libro con id=${id_libro}.` });
      }
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar todos los libros
exports.deleteAll = (req, res) => {
  Libro.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} libros eliminados correctamente.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};
