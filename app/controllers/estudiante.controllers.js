// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Estudiante = db.estudiantes;
const Op = db.Sequelize.Op;

// Crea y guarda un nuevo estudiante
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre, de lo contrario returna error
    if (!req.body.nombre) {
        res.status(400).send({
            message: "El contenido no puede estar vacio!"
        });
        return;
    }

    // Crea un estudiante, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const estudiante = {
        id_estudiante: req.body.id_estudiante,
        nombre: req.body.nombre,
        carnet: req.body.carnet, 
        correo: req.body.correo,
        // utilizando ? nos ayuda a indicar que el paramatro puede ser opcional dado que si no viene, le podemos asignar un valor default
        status: req.body.status ? req.body.status : false
    };

    // Guarda un nuevo estudiante en la base de datos 
    Estudiante.create(estudiante)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Se produjo algun error al crear al estudiante."
            });
        });
};

// Recupera todos los estudiantes de la base de datos.
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Estudiante.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Se produjo algun error al recuperar a los estudiante."
            });
        });
};

// Find a single Tutorial with an id
exports.findOne = (req, res) => {
    const id_estudiante = req.params.id_estudiante;

    Estudiante.findByPk(id_estudiante)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar al estudiante con el id=" + id_estudiante
            });
        });
};

// Update a Tutorial by the id in the request
exports.update = (req, res) => {
    const id_estudiante = req.params.id_estudiante;

    Estudiante.update(req.body, {
        where: { id_estudiante: id_estudiante }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Estudiante fue actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se puede actualizar al estudiante con el id=${id_estudiante}. Tal vez no se encontro al estudiante o req.body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar al estudiante con el id=" + id_estudiante
            });
        });
};

// Delete a Client with the specified id in the request
exports.delete = (req, res) => {
    const id_estudiante = req.params.id_estudiante;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Estudiante.destroy({
        where: { id_estudiante: id_estudiante }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "El estudiante fue borrado exitosamente!"
                });
            } else {
                res.send({
                    message: `No se puede borrar al estudiante con el id=${id_estudiante}. El estudiante no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el Tutorial con el id=" + id_estudiante
            });
        });
};

// Delete all Clients from the database.
exports.deleteAll = (req, res) => {
    Estudiante.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} los estudiantes fueron eliminados exitosamente!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Algun error ocurrio mientras se removian a todos los estudiantes."
            });
        });
};

// find all active Client, basado en el atributo status vamos a buscar que solo los clientes activos
exports.findAllStatus = (req, res) => {
    Estudiante.findAll({ where: { status: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Algun error ocurrio mientras se recuperaban a los estudiantes."
            });
        }); 
};