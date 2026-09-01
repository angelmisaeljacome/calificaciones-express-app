const express = require("express");
const alumnoRoutes = require("./routes/alumnoRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.use("/api/alumnos", alumnoRoutes);

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});