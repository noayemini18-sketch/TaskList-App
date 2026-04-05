// ENTITY.js - הקובץ שאחראי על הגדרת הטבלה בDB 
const { EntitySchema } = require("typeorm"); // מאפשר לי להגדיר טבלה, ייבוא ספרייה מTYPEORM

module.exports = new EntitySchema({ // יוצר אובייקט שמייצג טבלה בDB, הגשר בין הקוד לDB 
    name: "Task",              // שם המחלקה ב־ORM
    tableName: "tasks",        // השם של הטבלה בDB
    columns: { // הגדרת עמודות 

        id: { // המזהה של כל רשומה
            primary: true,     // מפתח ראשי
            type: "int",       // סוג העמודה מספרי
            generated: true    // ה־id נוצר אוטומטית
        },

        title: {
            type: "varchar"    // כותרת המשימה - מחרוזת 
        },

        completed: {
            type: "boolean",   // האם המשימה הושלמה
            default: false
        },

        createdAt: {
            type: "timestamp", // מתי שנוצרה המשימה
            createDate: true,
        },

        description: {        // מידע נוסף על המשימה (תיאור)
            type: "varchar",  // מחרוזת - טקסט
            nullable: true    // מאפשר עמודה ריקה
        }
    }
});