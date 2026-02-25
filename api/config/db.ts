import { Sequelize } from "sequelize";

// Agregamos el "_pass" a la contraseña
const db = new Sequelize("smiluster", "smiluster_user", "smiluster_pass", {
    host: "database", 
    dialect: "mariadb", 
    port: 3306,         
    logging: false      
});

export default db;