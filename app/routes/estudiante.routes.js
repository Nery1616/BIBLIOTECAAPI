module.exports = app => {
    const estudiantes = require("../controllers/estudiante.controllers.js");
    var router = require("express").Router();
    // Create a new Client
    router.post("/create/", estudiantes.create);
    // Retrieve all Client
    router.get("/", estudiantes.findAll);
    // Retrieve all published Client
    router.get("/status", estudiantes.findAllStatus);
    // Retrieve a single Client with id
    router.get("/:id_estudiante", estudiantes.findOne);
    // Update a Client with id
    router.put("/update/:id_estudiante", estudiantes.update);
    // Delete a Client with id
    router.delete("/delete/:id_estudiante", estudiantes.delete);
    // Delete all Cliente
    router.delete("/delete/", estudiantes.deleteAll);
    // Podemos utilizar como una opcion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/estudiante/
    app.use("/api/student", router);
};