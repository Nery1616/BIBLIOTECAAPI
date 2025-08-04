module.exports = app => {
  const prestamos = require("../controllers/prestamo.controllers.js");
  const router = require("express").Router();

  router.post("/create", prestamos.create);
  router.get("/", prestamos.findAll);
  router.put("/update/:id_prestamo", prestamos.update);
  router.get("/:id_prestamo", prestamos.findOne);
  router.delete("/delete/:id_prestamo", prestamos.delete);
  app.use("/api/prestamos", router);
};

