// index.js - מכיל את הBACKEND והנתיבים 

require("reflect-metadata"); // טעינת הספרייה כדי שנוכל לזכור מידע על הטבלה
const express = require("express"); // מביא את ספריית EXPRESS לפרויקט
const cors = require("cors"); // ייבוא ספרייה כדי שהגישה לא תהיה חסומה
const AppDataSource = require("./DataSource"); // חיבור ל‑DB דרך DataSource ,ייבוא הDATASOURCE
const Task = require("./entity"); // ייבוא TASK, ייצוג הטבלה TASKS בDB 

const app = express(); // אובייקט שמייצג את השרת שלי , פעולות על השרת

app.use(cors({ //  הגבלה לפי מקור מסוים
    origin: "http://localhost:5173" // המקור שמורשה לשלוח בקשות לשרת
  }));

app.use(express.json()); // תרגום הבקשות ל‑JSON

// MIDDLEWARE
app.use((req, res, next) => { // פעולה שעושים לפני הראוט
    console.log(`Request Method: ${req.method}`); // הדפסת סוג הבקשה 
    console.log(`Request Data:`, req.body); // הדפסת המידע 
    next(); // חובה בשביל שהבקשה תמשיך לראוט
});

// 
AppDataSource.initialize() // מאפשר תקשורת עם הDB
    .then(() => console.log("Connected with TypeORM")) // הצלחה
    .catch(err => console.error(err)); // שגיאה

// **R** מקבלת את כל המשימות
app.get("/tasks", async (req, res) => { // הגדרת נתיב GET
    try {
        const tasks = await AppDataSource.getRepository(Task).find(); // גישה לכל הפעולות על טבלת TASK והחזרת הרשומות 
        res.json(tasks); // החזרת תשובה 
    } catch (err) {
        console.error(err); // הדפסת השגיאה 
        res.status(500).json({ message: "Database error" }); // החזרת סטטוס קוד והודעה קצרה
    }
});

// **C** הוספת משימה חדשה
app.post("/tasks", async (req, res) => { // הגדרת נתיב POST
    let { user_name, title, completed, description } = req.body; // מקבלים את המידע מהBODY

    // אם לא נשלח שם משתמש - נשמור "Guest"
    if (!user_name) {
        user_name = "Guest";
    }

    try {
        const repo = AppDataSource.getRepository(Task); 

        const task = repo.create({ // יוצר אובייקט חדש 
            user_name,          // שם המשתמש
            title,              // כותרת
            completed: completed || false, // סטטוס
            description         // תיאור
        });

        const result = await repo.save(task); // שומר בDB
        res.status(201).json(result); 

    } catch (err) {
        console.error("FULL ERROR:", err);
        res.status(500).json({ message: "Database error" });
    }
});

// **D** מחיקת משימה לפי ID
app.delete("/tasks/:id", async (req, res) => { // הגדרת נתיב DELETE
    const id = parseInt(req.params.id); // הופכים את המחרוזת למספר
    try {
        const repo = AppDataSource.getRepository(Task); 

        const task = await repo.findOneBy({ id }); // מחפש רשומה אחת לפי ID

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        await repo.remove(task); // מוחק מהDB
        res.json({ message: "Task deleted", task });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
});

// **U** שינוי משימה
app.put("/tasks/:id", async (req, res) => { // הגדרת נתיב PUT
    const id = parseInt(req.params.id); // הופך מחרוזת למספר 
    const { user_name, title, completed, description } = req.body; // מקבלים את המידע מהBODY

    // אם לא נשלח שם משתמש - נשמור "Guest"
    const updatedUser = user_name || "Guest";

    try {
        const repo = AppDataSource.getRepository(Task);

        const task = await repo.findOneBy({ id }); // מוצאים את הרשומה לפי הID

        if (!task) { // אם לא נמצאה רשומה
            return res.status(404).json({ message: "Task not found" });
        }

        task.user_name = updatedUser; // מעדכן את היוזר באובייקט
        task.title = title; // מעדכן את הכותרת באובייקט 
        task.completed = completed; // מעדכן את המצב באובייקט 
        task.description = description; // מעדכן את התיאור

        const result = await repo.save(task); // שומר את השינוי בDB
        res.json(result); // מחזיר את התשובה

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
});

// הפעלת השרת
const PORT = 3000; // פורט השרת 
app.listen(PORT, () => { // מאזינים לבקשות 
    console.log(`Server running on port ${PORT}`); // הדפסה שהשרת פעיל 
});