// ============================================================
// ===== مصفوفة 2: الأحداث (Events) والطرق (Methods) =====
// ============================================================
const examQuestions = [

{
        question: "من طرق إظهار شريط أدوات التحكم النقر على قائمة File ثم اختيار Toolbox.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. يُظهر Toolbox من قائمة View وليس من قائمة File."
    },

{
  question: "الحدث هو فعل يقوم به المستخدم وينتج عنه رد فعل مثل تنفيذ إجراء معين.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، الأحداث (Events) هي أفعال المستخدم (نقر، كتابة، تحريك) أو النظام التي تستدعي إجراءات برمجية معينة."
},

{
  question: "كل الأحداث تحتاج تدخل المستخدم.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، هناك أحداث زمنية (Timer) وأحداث نظام تحدث تلقائياً دون تدخل المستخدم، مثل حدث Load عند تحميل النموذج."
},

{
  question: "اسم الحدث يأخذ الصيغة: (اسم الكائن_اسم الحدث).",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، مثال: Command1_Click، TextBox1_Change، Form_Load."
},

{
  question: "المستخدم دائماً هو السبب المباشر للحدث.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، بعض الأحداث سببها النظام أو البرنامج نفسه (مثل Timer_Tick، Form_Load) وليس المستخدم."
},

{
  question: "الحدث (المؤقت) يقع دون تدخل المستخدم.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، حدث المؤقت (Timer) يحدث تلقائياً وفقاً للفاصل الزمني المحدد في خاصية Interval."
},

{
  question: "توقيت حدوث الحدث DblClick عند النقر المفرد على أداة معينة أو على النموذج.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، DblClick يحدث عند النقر المزدوج (Double Click)، وليس النقر المفرد (الذي يحدث له Click)."
},

{
  question: "توقيت حدوث الحدث MouseMove عند تحريك مؤشر الفأرة فوق الأداة.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، MouseMove يتم استدعاؤه كلما تحرك مؤشر الفأرة فوق حدود الأداة."
},

{
  question: "توقيت حدوث الحدث Click عند النقر المزدوج على أداة معينة أو على النموذج.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، Click يحدث عند النقر المفرد (Single Click)، وليس المزدوج."
},

{
  question: "توقيت حدوث الحدث MouseDown عند إبقاء زر الفأرة لأسفل.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، MouseDown يحدث عند الضغط على زر الفأرة (وليس عند رفعه)."
},

{
  question: "توقيت حدوث الحدث MouseUp عند إبقاء زر الفأرة لأسفل.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، MouseUp يحدث عند رفع زر الفأرة (تحريره) بعد الضغط، وليس عند إبقائه لأسفل."
},

{
  question: "توقيت حدوث الحدث DragDrop عند نقل أداة من مكان لآخر.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، DragDrop يحدث عند إسقاط (Drop) كائن تم سحبه (Drag) فوق كائن آخر."
},

{
  question: "توقيت حدوث الحدث KeyUp عند إنهاء الضغط على مفتاح من لوحة المفاتيح.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، KeyUp يحدث عند تحرير المفتاح (رفع الضغط عنه)."
},

{
  question: "توقيت حدوث الحدث KeyPress عند الضغط على مفتاح من لوحة المفاتيح.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، KeyPress يحدث عند الضغط على مفتاح (مع تمييز الحروف الكبيرة والصغيرة)."
},

{
  question: "توقيت حدوث الحدث KeyDown عند إبقاء الضغط على مفتاح من لوحة المفاتيح لأسفل.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، KeyDown يحدث عند الضغط على المفتاح (قبل تحريره)."
},

{
  question: "لا يشترك النموذج مع الأدوات في أي حدث.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، النموذج له أحداث خاصة به (مثل Load، Resize، Activate) تشبه أحداث الأدوات ولكنها خاصة بالنموذج نفسه."
},

{
  question: "الطرق (Methods) هي عبارة عن وظائف جاهزة ترتبط بكينونة معينة لتنفيذ إجراء محدد.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، الطرق (Methods) هي دوال أو إجراءات مدمجة تنتمي لكائن معين وتؤدي وظيفة محددة (مثل Show، Hide، Move)."
},

{
  question: "حدث (KeyPress) يعتبر من الأحداث الخاصة بالتعامل مع الفأرة.",
  options: ["صح", "خطأ"],
  correctAnswer: 1,
  correction: "خطأ، KeyPress خاص بلوحة المفاتيح (Keyboard)، أما أحداث الفأرة فهي Click، MouseMove، MouseDown، MouseUp، DblClick."
},

{
  question: "الطريقة (Method) المستخدمة لإخفاء النموذج أو أداة التحكم برمجياً هي: Hide.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، Hide تُخفي الكائن عن الشاشة (مع بقائه في الذاكرة)، ويمكن إظهاره مجدداً بـ Show."
},

{
  question: "الطريقة (Method) المستخدمة لإظهار النموذج على الشاشة برمجياً هي: Show.",
  options: ["صح", "خطأ"],
  correctAnswer: 0,
  correction: "صحيح، Show تعرض النموذج أو الأداة التي تم إخفاؤها بـ Hide."
},

{
  question: "أي مما يلي يعد مثالاً على أحداث الفأرة (Mouse Events) في الفيجوال بيسك؟",
  options: [
    "أ) KeyPress , KeyDown , KeyUp",
    "ب) Click , DbClick , MouseMove , MouseDown , MouseUp",
    "ج) DragDrop , standard.EXE , Open"
  ],
  correctAnswer: 1,
  correction: "الإجابة الصحيحة: ب. هذه كلها أحداث خاصة بالفأرة. أ خاص بلوحة المفاتيح، وج يحتوي على DragDrop (حدث فأرة) ولكن الباقي ليس أحداثاً."
},

{
  question: "أي مما يلي يعد مثالاً على أحداث لوحة المفاتيح (Keyboard Events) في الفيجوال بيسك؟",
  options: [
    "أ) Click , DbClick",
    "ب) DragDrop , MouseMove",
    "ج) KeyPress , KeyDown , KeyUp"
  ],
  correctAnswer: 2,
  correction: "الإجابة الصحيحة: ج. كلها أحداث خاصة بلوحة المفاتيح."
},

{
        question: "الحدث الذي يتم تنفيذه عند الضغط على مفتاح من لوحة المفاتيح:",
        options: ["أ) KeyPress", "ب) KeyDown", "ج) KeyUp", "د) Click"],
        correctAnswer: 0,
        correction: "يحدث KeyPress عند الضغط على مفتاح يولّد حرفاً، بينما يسبقُه KeyDown ويتبعه KeyUp."
    },

{
        question: "أداة Timer في البيسك المرئي تستخدم لـ:",
        options: [
            "أ) تنفيذ مهام على فترات زمنية منتظمة",
            "ب) حساب الوقت الحالي",
            "ج) عرض الوقت والتاريخ",
            "د) التحكم في سرعة التنفيذ"
        ],
        correctAnswer: 0,
        correction: "تُطلق أداة Timer حدث Timer دوريّاً وفق القيمة المحددة في الخاصية Interval لتنفيذ مهام بانتظام."
    },

{
  question: "ما المقصود بالطرق (Methods) في لغة البيسك المرئي؟",
  options: [
    "أ) هي عبارة عن وظائف جاهزة ترتبط بكينونة (أو أداة) معينة من خلال اسم هذه الكينونة لتنفيذ إجراء محدد مثل (Drag, Move, Show, Hide).",
    "ب) هي القواعد واللوائح المستخدمة لتلافي الولوج غير المصرح به للبيانات.",
    "ج) هي النوافذ التي تظهر للمستخدم عند تشغيل البرنامج لأول مرة."
  ],
  correctAnswer: 0,
  correction: "الإجابة الصحيحة: أ. الطرق (Methods) هي إجراءات مدمجة تابعة للكائن. ب يتعلق بأمن البيانات، وج يتعلق بالنماذج."
},

{
        question: "الإجراء نوع ()Click تنفذ مباشرة بمجرد الضغط على زر الأوامر.",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة؛ يرتبط حدث Click بزر الأمر ويُنفَّذ كوده تلقائياً عند النقر عليه."
    },

{
        question: "أهم حدث للنموذج هو الحدث Click.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. أهم حدث للنموذج (Form) هو الحدث Load لأنه يمثل مرحلة تحميل النموذج في الذاكرة وتحديد إعداداته الأولية."
    },

{
        question: "يشتغل الحدث Load عند تحميل زر الأمر للنموذج.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. الحدث Load يشتغل عند تحميل النموذج نفسه في الذاكرة وليس عند تحميل زر الأمر."
    },

{
        question: "يستفاد من الحدث KeyPress في تحديد القيمة الأولية للمتغيرات.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. يستفاد من الحدث Load في تحديد القيم الأولية للمتغيرات، بينما KeyPress يختص بنقر مفاتيح لوحة المفاتيح."
    },

{
        question: "يستفاد من الحدث Load في توجيه التركيز لأداة معينة.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. لا يمكن توجيه التركيز (Focus) لأداة أثناء الحدث Load لأن الأدوات لم تظهر بعد على الشاشة؛ يتم ذلك في حدث Activate أو عبر الطريقة SetFocus."
    },

{
        question: "الطريقة Show تعمل غالباً مع الحدث Load.",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة؛ تُستخدم الطريقة Show لإظهار النموذج أو الأداة بعد تهيئته أو تحميله."
    },

{
        question: "الطرق قد تكون إجراءات تقوم بوظيفة ما ولكن لا تعود بقيمة.",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة؛ كثير من الطرق (Methods) تعمل كإجراءات تنفّذ سلوكاً محدداً دون إرجاع قيمة."
    },

{
        question: "ترتبط الطرق باسم الكينونة حيث تكتب اسم الطريقة يليها اسم الكينونة.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. الصياغة الصحيحة هي كتابة اسم الكينونة أولاً ثم نقطة ثم اسم الطريقة (مثل Form1.Show)."
    },

{
        question: "الطريقة Show تخفي الأداة.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. الطريقة Show تقوم بإظهار الأداة أو النموذج."
    },

{
        question: "الطريقة Hide تظهر الأداة.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. الطريقة Hide تقوم بإخفاء الأداة أو النموذج."
    },

{
        question: "الطريقة Drag لسحب الأداة.",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة؛ تُستخدم الطريقة Drag للتحكم في سحب الأداة أثناء التشغيل."
    },

{
        question: "الطريقة Move لنقل الأداة.",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة؛ تُستخدم الطريقة Move لتغيير موقع الأداة (وأبعادها عند تحديدها) برمجياً."
    },

{
        question: "عند كتابة الطريقة ينبغي أن يتم الفصل بين الطريقة والأداة بنقطة.",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة؛ يُفصل بين اسم الأداة والطريقة أو الخاصية بنقطة (.) مثل Text1.SetFocus."
    },

{
        question: "تعمل الخاصية AutoComplete عند الضغط على المفتاح F4.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. المفتاح F4 في بيئة فيجوال بيسك يُستخدم لإظهار نافذة الخصائص (Properties Window)."
    },

{
        question: "الخاصية AutoComplete وظيفتها إتمام اسم الطريقة دون الخاصية.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "خطأ. وظيفة الإكمال التلقائي تقوم بإتمام أسماء الأدوات، الكلمات المحجوزة، الطرق، والخواص معاً."
    },

{
        question: "لتنسيق التاريخ بطريقة معينة تستخدم الدالة:",
        options: ["Year()", "Format()", "Weekday()", "Month()"],
        correctAnswer: 1,
        correction: "تُستخدم الدالة Format() لإخراج التاريخ أو الرقم وفق تنسيق مخصص، بينما تستخرج Year وMonth وWeekday جزءاً محدداً فقط."
    },

{
        question: "الصيغة Move x1, y1 تستخدم لـ:",
        options: ["رسم دائرة", "مسح ما هو مطبوع على النموذج", "حركة النموذج", "إظهار النموذج"],
        correctAnswer: 2,
        correction: "تُستخدم الطريقة Move لنقل النموذج أو الأداة وتغيير موقعه على الشاشة."
    },

{
        question: "عند استدعاء الدالة Command1_Click() فإن الإجراء يعمل من خلال:",
        options: [
            "أ) من خلال الحدث Click",
            "ب) من خلال الحدث Command1",
            "ج) كل ما سبق"
        ],
        correctAnswer: 0,
        correction: "يرتبط هذا الإجراء بحدث النقر Click على الزر Command1."
    },

{
        question: "يشترط في استخدام الطريقة (SetFocus) أن تكون الأداة المطلوب التركيز عليها ظاهرة وغير فعالة.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "التصحيح: يشترط في الطريقة SetFocus أن تكون الأداة ظاهرة ومفعلة (Enabled = True)."
    },

{
        question: "تستخدم هذه الصيغة لإظهار النموذج Form1 عن طريق استدعاء الوظيفة (Show).",
        options: ["صح", "خطأ"],
        correctAnswer: 0,
        correction: "العبارة صحيحة، الطريقة Show تستخدم لإظهار النماذج."
    },

{
        question: "الأحداث هي وظائف جاهزة ترتبط بأداة معينة من خلال اسمها.",
        options: ["صح", "خطأ"],
        correctAnswer: 1,
        correction: "التصحيح: الأحداث هي أفعال تقع على الأداة (مثل النقر الكليك)، أما الوظائف الجاهزة المرتبطة بالأداة فهي الطرق (Methods)."
    }

];
console.log("✅ تم تحميل المصفوفة الثانية (الأحداث والطرق)! عدد الأسئلة: " + examQuestions.length);
