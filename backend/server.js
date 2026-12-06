import "dotenv/config"
import app from "./src/app.js"
import conectarDB from "./src/config/database.js"

const PORT = process.env.PORT

const iniciarServidor = async () => {
    console.log("EMAIL_USER:", process.env.EMAIL_USER);
    console.log("EMAIL_PASS length:", process.env.EMAIL_PASS?.length);
    try{
        await conectarDB();
        app.listen(PORT, () => {
            console.log(`Servidor ejecutandose en http://loacalhost:${PORT}`);
        });
    }
    catch(error){
        console.error("Error al iniciar servidor:", error.message);
        process.exit(1);
    }
}

iniciarServidor();