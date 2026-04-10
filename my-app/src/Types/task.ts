// קובץ המשמש כתבנית של משימה //*

export type Task = {
    id: number; // מזהה ייחודי לכל משימה (ID מהשרת)
    title: string; // כותרת המשימה
    description: string; // תיאור המשימה
    completed: boolean; // האם המשימה בוצעה או לא
  };