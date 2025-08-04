module.exports = (sequelize, Sequelize) => {
  const Prestamo = sequelize.define("prestamo", {
    id_prestamo: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    fecha_prestamo: {
      type: Sequelize.DATEONLY,
      defaultValue: Sequelize.NOW
    },
    fecha_devolucion: {
      type: Sequelize.DATEONLY,
      allowNull: true
    }
  });

  return Prestamo;
};
