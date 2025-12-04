const express = require("express");
const app = express();
const mascotasRoutes = require("./routes/mascotas.routes");

app.use(express.json());


app.use("/mascotas", mascotasRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto http://localhost:${PORT}`));
