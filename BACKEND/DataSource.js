// DataSource.js - חיבור ל-DB באמצעות TypeORM

require("reflect-metadata"); // קריאה לספרייה, מאפשר לTYPORM לזכור מידע על הENTITY
const { DataSource } = require("typeorm"); // האובייקט שמנהל את החיבור לDB 
const Task = require("./entity"); // ייבוא EntitySchema של הטבלה 

// חיבור לDB
const AppDataSource = new DataSource({ // ההגדרות של החיבור לDB 
    type: "postgres",         // סוג הDB שלי 
    host: "localhost",        // השרת שלי 
    port: 5432,               // פורט ברירת מחדל 
    username: "postgres",     
    password: "12345678",     // הסיסמה שלי 
    database: "MyDatabase",   // שם ה DB שלי 
    synchronize: false,       // לשימוש במיגרציה - לא מעדכן את הטבלה אוטומטית אלא רק דרך מיגרציות
    entities: [Task],         // הגדרה איזו טבלה לנהל 
    migrations: [__dirname + "/migrations/*.js"], //  נתיב לקבצי המיגרציה
});

module.exports = AppDataSource; // כשמישהו ייבא את הקובץ הזה, הוא יקבל את AppDataSource - לשימוש האובייקט בקבצים אחרים