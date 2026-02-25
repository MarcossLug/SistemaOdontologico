import db from "../config/db";
import License from "./License";
import Act from "./Act";
import User from "./User";
import Patient from "./Patient";
import Facture from "./Facture";
import Appointment from "./Appointment";
import Document from "./Documents";
import Payment from "./Payment";
import Product from "./Product";
import Settings from "./Settings";
import Stock from "./Stock";
import Tooth from "./Tooth";
import ToothAct from "./ToothAct";
import ToothRDV from "./ToothRDV";
import Service from "./Service";
import AppointmentService from "./AppointmentService";
import Logs from "./Logs";

let models: any = {
    License, Act, Patient, Settings, Product, Stock, User, Facture,
    Appointment, Document, Payment, Tooth, ToothAct, ToothRDV,
    Service, AppointmentService, Logs
};

// 1. Inicializar modelos
for (const modelName of Object.keys(models)) {
    if (typeof models[modelName].initModel === "function") {
        models[modelName] = models[modelName].initModel();
    }
}

// 2. Asociar relaciones
for (const modelName of Object.keys(models)) {
    if (typeof models[modelName].associate === "function") {
        models[modelName].associate(models);
    }
}

// 3. SINCRONIZACIÓN SECUENCIAL ESTRICTA
const syncDatabase = async () => {
    try {
        console.log("Iniciando sincronización secuencial estricta...");

        const orderedModels = [
            models.License,     // Nivel 0 (No depende de nadie)
            models.Product,     // Nivel 1
            models.Stock,       // Nivel 1
            models.Service,     // Nivel 1
            models.Logs,        // Nivel 1
            models.Settings,    // Nivel 1
            models.User,        // Nivel 1
            models.Patient,     // Nivel 1
            models.Facture,     // Nivel 1
            models.Act,         // Nivel 1
            models.Tooth,       // Nivel 2
            models.Appointment, // Nivel 2
            models.Document,    // Nivel 3
            models.Payment,     // Nivel 3
            models.ToothAct,    // Nivel 4
            models.ToothRDV,    // Nivel 4
            models.AppointmentService // Nivel 4
        ];

        // Sincronizamos una por una
        for (const model of orderedModels) {
            await model.sync({ force: false });
        }

        console.log("Tables created");
    } catch (error) {
        console.error("Error al crear las tablas:", error);
    }
};

syncDatabase();

export {
    models, db, Act, User, License, Patient, Appointment, Document,
    Facture, Payment, Product, Settings, Stock, Tooth, ToothAct,
    ToothRDV, Service, AppointmentService, Logs
};