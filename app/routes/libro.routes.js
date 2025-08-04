module.exports = app => {
  const libros = require("../controllers/libro.controllers.js");
  var router = require("express").Router();

  // Crear un nuevo libro
  router.post("/create/", libros.create);

  // Obtener todos los libros
  router.get("/", libros.findAll);

  // Obtener un libro por ID
  router.get("/:id_libro", libros.findOne);

  // Actualizar un libro por ID
  router.put("/update/:id_libro", libros.update);

  // Eliminar un libro por ID
  router.delete("/delete/:id_libro", libros.delete);

  // Eliminar todos los libros
  router.delete("/delete/", libros.deleteAll);

  app.use("/api/libros", router);
};
