
import { Question } from './types';

export const QUIZ_QUESTIONS: Question[] = [
  // Group 1: Outputs
  {
    id: 1,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على مفهوم العمليات الحسابية في:",
    code: "console.log(10 / 2);\nconsole.log(5 * 3);",
    options: ["5 , 15", "5 , 8", "2 , 15", "10 , 5"],
    correctAnswer: 0
  },
  {
    id: 2,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على مفهوم إعادة تعيين المتغيرات في:",
    code: "let status = \"قيد الانتظار\";\nstatus = \"تم الإرسال\";\nconsole.log(status);",
    options: ["status", "قيد الانتظار", "تم الإرسال", "قيد الانتظار تم الإرسال"],
    correctAnswer: 2
  },
  {
    id: 3,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على مفهوم الجمل الشرطية في:",
    code: "let degree = 25;\nif (degree > 30) {\n  console.log(\"الجو حار\");\n} else {\n  console.log(\"الجو معتدل\");\n}",
    options: ["الجو حار", "الجو معتدل", "25", "لا شيء مما سبق"],
    correctAnswer: 1
  },
  {
    id: 4,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على تسلسل التنفيذ في:",
    code: "let a = 100;\nlet b = 50;\na = b;\nconsole.log(a);",
    options: ["100", "50", "150", "0"],
    correctAnswer: 1
  },
  {
    id: 5,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على مقارنة الأرقام في:",
    code: "let x = 7;\nlet y = 7;\nif (x > y) {\n  console.log(\"أكبر\");\n} else if (x == y) {\n  console.log(\"متساوي\");\n} else {\n  console.log(\"أصغر\");\n}",
    options: ["أكبر", "متساوي", "أصغر", "7"],
    correctAnswer: 1
  },
  {
    id: 6,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على طباعة النصوص والمتغيرات في:",
    code: "let name = \"أحمد\";\nconsole.log(\"name\");",
    options: ["أحمد", "\"أحمد\"", "name", "خطأ برمي"],
    correctAnswer: 2
  },
  {
    id: 7,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على العمليات داخل الشرط في:",
    code: "if (10 < 20) {\n  console.log(10 - 5);\n}",
    options: ["10", "5", "20", "15"],
    correctAnswer: 1
  },
  {
    id: 8,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على تحديث قيم المتغيرات في:",
    code: "let points = 10;\npoints = points + 5;\nconsole.log(points);",
    options: ["10", "5", "15", "105"],
    correctAnswer: 2
  },
  {
    id: 9,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على الشروط المتعددة في:",
    code: "let code = 1;\nif (code == 1) {\n  console.log(\"تفعيل\");\n}\ncode = 0;\nif (code == 1) {\n  console.log(\"إيقاف\");\n}",
    options: ["تفعيل", "إيقاف", "تفعيل إيقاف", "لا شيء مما سبق"],
    correctAnswer: 0
  },
  {
    id: 10,
    group: "المجموعة الأولى: حدد النتيجة التي سيتم إخراجها",
    text: "بناءً على أولوية العمليات في:",
    code: "console.log(2 + 3 * 2);",
    options: ["10", "8", "7", "12"],
    correctAnswer: 1
  },
  // Group 2: Selecting Code
  {
    id: 11,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يقوم بإخراج ما يلي: بحر",
    options: [
      "let place = \"بحر\";\nconsole.log(place);",
      "let place = \"بر\";\nplace = \"بحر\";\nconsole.log(place);",
      "كل من 1 و 2 صحيحان.",
      "لا شيء مما سبق."
    ],
    correctAnswer: 2
  },
  {
    id: 12,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يطبع \"ناجح\" إذا كانت الدرجة (grade) تساوي 50 أو أكثر",
    options: [
      "if (grade > 50) {\n  console.log(\"ناجح\");\n}",
      "if (grade == 50) {\n  console.log(\"ناجح\");\n}",
      "if (grade >= 50) {\n  console.log(\"ناجح\");\n}",
      "if (grade < 50) {\n  console.log(\"ناجح\");\n}"
    ],
    correctAnswer: 2
  },
  {
    id: 13,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يقوم بإخراج النتيجة 20 ثم 10",
    options: [
      "console.log(20);\nconsole.log(10);",
      "console.log(10 + 10);\nconsole.log(20 / 2);",
      "كل من 1 و 2 صحيحان.",
      "لا شيء مما سبق."
    ],
    correctAnswer: 2
  },
  {
    id: 14,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يطبع \"العدد زوجي\" عند تحقق الشرط",
    options: [
      "if (num % 2 == 0) {\n  console.log(\"العدد زوجي\");\n}",
      "if (num % 2 == 0)\n  console.log(\"العدد زوجي\");",
      "if (num % 2 == 0) {\n  \"العدد زوجي\"\n}",
      "الخيارين 1 و 2 صحيحان من الناحية القواعدية."
    ],
    correctAnswer: 3
  },
  {
    id: 15,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي ينقص 1 من المتغير count",
    options: [
      "count = count + 1;",
      "count = count - 1;",
      "count - 1;",
      "let count = -1;"
    ],
    correctAnswer: 1
  },
  {
    id: 16,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "أي برنامج سيطبع \"مرحباً\" مرتين؟",
    options: [
      "console.log(\"مرحباً\");\nconsole.log(\"مرحباً\");",
      "let m = \"مرحباً\";\nconsole.log(m);\nconsole.log(m);",
      "كل من 1 و 2 صحيحان.",
      "لا شيء مما سبق."
    ],
    correctAnswer: 2
  },
  {
    id: 17,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يغير قيمة color إلى \"أزرق\" فقط إذا كان المتغير x يساوي 5",
    options: [
      "if (x == 5) {\n  color = \"أزرق\";\n}",
      "if (x = 5) {\n  color = \"أزرق\";\n}",
      "let color = \"أزرق\";",
      "if (x == 5) {\n  console.log(\"أزرق\");\n}"
    ],
    correctAnswer: 0
  },
  {
    id: 18,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يطبع 8 كنتيجة لعملية ضرب",
    options: [
      "console.log(4 + 4);",
      "console.log(2 * 4);",
      "console.log(10 - 2);",
      "console.log(16 / 2);"
    ],
    correctAnswer: 1
  },
  {
    id: 19,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "أي برنامج يوضح الاستخدام الصحيح للمتغيرات النصية؟",
    options: [
      "let x = \"10\";\nconsole.log(x);",
      "let x = 10;\nconsole.log(x);",
      "let x = \"مرحبا\";\nconsole.log(x);",
      "جميع ما سبق صحيح."
    ],
    correctAnswer: 3
  },
  {
    id: 20,
    group: "المجموعة الثانية: حدد البرنامج المناسب للحصول على النتيجة المذكورة",
    text: "حدد البرنامج الذي يطبع \"الوزن زائد\" إذا كان weight أكبر من 100",
    options: [
      "if (weight > 100) {\n  console.log(\"الوزن زائد\");\n}",
      "if (weight < 100) {\n  console.log(\"الوزن زائد\");\n}",
      "if (weight == 100) {\n  console.log(\"الوزن زائد\");\n}",
      "let weight = 101;\nconsole.log(\"الوزن زائد\");"
    ],
    correctAnswer: 0
  }
];
