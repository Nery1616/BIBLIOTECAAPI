const db = require("../models");
const Prestamo = db.prestamos;
const Libro = db.libros;
const Estudiante = db.estudiantes;

// Crear un nuevo préstamo
exports.create = async (req, res) => {
  try {
    const { id_libro, id_estudiante, fecha_prestamo, fecha_devolucion } = req.body;

    const nuevoPrestamo = await Prestamo.create({
      id_libro,
      id_estudiante,
      fecha_prestamo,
      fecha_devolucion
    });

    res.status(201).json(nuevoPrestamo);
  } catch (error) {
    res.status(500).json({ message: "Error al crear el préstamo", error: error.message });
  }
};

// Obtener todos los préstamos con información de libros y estudiantes
exports.findAll = async (req, res) => {
  try {
    const prestamos = await Prestamo.findAll({
      include: [
        { model: Libro, as: "libro" },
        { model: Estudiante, as: "estudiante" }
      ]
    });

    res.status(200).json(prestamos);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener préstamos", error: error.message });
  }
};

// Obtener un préstamo por ID
exports.findOne = async (req, res) => {
  try {
    const id_prestamo = req.params.id_prestamo;
    const prestamo = await Prestamo.findByPk(id_prestamo, {
      include: [
        { model: Libro, as: "libro" },
        { model: Estudiante, as: "estudiante" }
      ]
    });

    if (!prestamo) {
      return res.status(404).json({ message: "Préstamo no encontrado" });
    }

    res.status(200).json(prestamo);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el préstamo", error: error.message });
  }
};

// Actualizar un préstamo
exports.update = async (req, res) => {
  try {
    const id_prestamo = req.params.id_prestamo;

    const [updated] = await Prestamo.update(req.body, {
      where: { id_prestamo: id_prestamo }
    });

    if (updated === 1) {
      const prestamoActualizado = await Prestamo.findByPk(id_prestamo);
      res.status(200).json(prestamoActualizado);
    } else {
      res.status(404).json({ message: `No se pudo actualizar el préstamo con id=${id_prestamo}.` });
    }
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el préstamo", error: error.message });
  }
};

// Eliminar un préstamo
exports.delete = async (req, res) => {
  try {
    const id_prestamo = req.params.id_prestamo;
    const deleted = await Prestamo.destroy({
      where: { id_prestamo: id_prestamo }
    });

    if (deleted === 1) {
      res.status(200).json({ message: "Préstamo eliminado correctamente." });
    } else {
      res.status(404).json({ message: `No se encontró el préstamo con id=${id_prestamo}.` });
    }
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el préstamo", error: error.message });
  }
};
