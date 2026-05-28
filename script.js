// بنك الأسئلة - 30 سؤال
const questionsData = {
    libya: [
        {
            question: "ما اسم أول صحيفة ليبية صدرت على الإطلاق؟",
            answers: [
                { text: "الفجر الجديد", correct: false },
                { text: "طرابلس الغرب", correct: true },
                { text: "الرائد", correct: false },
                { text: "الوطن", correct: false }
            ],
            explanation: "صدرت صحيفة 'طرابلس الغرب' عام 1866م في العهد العثماني."
        },
        {
            question: "في أي عام بدأ البث الإذاعي الرسمي في ليبيا؟",
            answers: [
                { text: "1945", correct: false },
                { text: "1954", correct: true },
                { text: "1960", correct: false },
                { text: "1951", correct: false }
            ],
            explanation: "بدأ البث الإذاعي الليبي رسمياً عام 1954 من طرابلس."
        },
        {
            question: "ما اسم وكالة الأنباء الليبية الرسمية؟",
            answers: [
                { text: "ليبيا الآن", correct: false },
                { text: "وال", correct: true },
                { text: "أخبار ليبيا", correct: false },
                { text: "ليبيا برس", correct: false }
            ],
            explanation: "وكالة الأنباء الليبية (وال) تأسست عام 1964."
        },
        {
            question: "ما اسم أول قناة تلفزيونية ليبية؟",
            answers: [
                { text: "ليبيا الفضائية", correct: false },
                { text: "القناة الليبية", correct: true },
                { text: "تلفزيون طرابلس", correct: false },
                { text: "قناة ليبيا", correct: false }
            ],
            explanation: "انطلق التلفزيون الليبي بقناته 'القناة الليبية' عام 1968."
        },
        {
            question: "من هو الإعلامي الليبي الذي أطلق أول إذاعة خاصة ؟",
            answers: [
                { text: "محمود المصراتي", correct: false },
                { text: "جمعة الفاخري", correct: true },
                { text: "محمد القمودي", correct: false },
                { text: "عبد الرزاق العرادي", correct: false }
            ],
            explanation: "الإعلامي جمعة الفاخري أسس إذاعة 'صوت ليبيا الحرة'."
        },
        {
            question: "في أي مدينة ليبية صدرت أول صحيفة أهلية؟",
            answers: [
                { text: "طرابلس", correct: false },
                { text: "بنغازي", correct: true },
                { text: "مصراتة", correct: false },
                { text: "الزاوية", correct: false }
            ],
            explanation: "صدرت أول صحيفة أهلية في بنغازي عام 1912 باسم 'اللواء'."
        },
        {
            question: "ما اسم الإذاعة الليبية التي كانت تبث من الخارج ؟",
            answers: [
                { text: "إذاعة ليبيا الحرة", correct: false },
                { text: "إذاعة صوت ليبيا", correct: true },
                { text: "إذاعة طرابلس", correct: false },
                { text: "إذاعة الشعب", correct: false }
            ],
            explanation: "إذاعة صوت ليبيا كانت تبث من الخارج كصوت معارض."
        },
        {
            question: "متى تأسست نقابة الصحفيين الليبيين؟",
            answers: [
                { text: "1960", correct: false },
                { text: "1972", correct: true },
                { text: "1980", correct: false },
                { text: "1955", correct: false }
            ],
            explanation: "تأسست نقابة الصحفيين الليبيين عام 1972."
        },
        {
            question: "ما اسم أول مجلة ليبية متخصصة في الثقافة؟",
            answers: [
                { text: "الثقافة العربية", correct: false },
                { text: "الفصول الأربعة", correct: true },
                { text: "الرائد الثقافي", correct: false },
                { text: "ليبيا الثقافية", correct: false }
            ],
            explanation: "مجلة 'الفصول الأربعة' كانت من أوائل المجلات الثقافية الليبية."
        },
        {
            question: "من هو أول مدير للتلفزيون الليبي؟",
            answers: [
                { text: "خليفة التليسي", correct: false },
                { text: "محمد الصالحين بسيكري", correct: true },
                { text: "محمود السعدني", correct: false },
                { text: "محمد الفقيه", correct: false }
            ],
            explanation: "الأستاذ خليفة التليسي كان أول مدير للتلفزيون الليبي."
        }
    ],
    arab: [
        {
            question: "ما هي أول صحيفة عربية صدرت على الإطلاق؟",
            answers: [
                { text: "الأهرام المصرية", correct: false },
                { text: "الوقائع المصرية", correct: true },
                { text: "الحياة اللبنانية", correct: false },
                { text: "الشرق الأوسط", correct: false }
            ],
            explanation: "صدرت 'الوقائع المصرية' عام 1828م في عهد محمد علي باشا."
        },
        {
            question: "من هو الإعلامي العربي الذي قابل الرئيس John Kennedy؟",
            answers: [
                { text: "غسان تويني", correct: false },
                { text: "محمد حسنين هيكل", correct: true },
                { text: "طلال سلمان", correct: false },
                { text: "سليم اللوزي", correct: false }
            ],
            explanation: "هيكل أجرى المقابلة عام 1962 مع الرئيس John Kennedy."
        },
        {
            question: "ما اسم أطول برنامج إذاعي عربي؟",
            answers: [
                { text: "دنيا الهوى", correct: false },
                { text: "همسة عتاب", correct: true },
                { text: "طريق السلامة", correct: false },
                { text: "همسة في أذنك", correct: false }
            ],
            explanation: "برنامج 'همسة عتاب' استمر لأكثر من 50 عاماً."
        },
        {
            question: "ما اسم أول مجلة عربية متخصصة في الإعلام؟",
            answers: [
                { text: "الإعلام والعصر", correct: false },
                { text: "حوار", correct: true },
                { text: "البث العربي", correct: false },
                { text: "الفكر الإعلامي", correct: false }
            ],
            explanation: "مجلة 'حوار' صدرت في بيروت أواخر الستينيات."
        },
        {
            question: "في أي دولة عربية تأسست أول محطة تلفزيونية؟",
            answers: [
                { text: "مصر", correct: false },
                { text: "العراق", correct: true },
                { text: "لبنان", correct: false },
                { text: "سوريا", correct: false }
            ],
            explanation: "العراق كان أول دولة عربية تؤسس محطة تلفزيونية عام 1956."
        },
        {
            question: "من أسس صحيفة الأهرام المصرية؟",
            answers: [
                { text: "سليم تقلا", correct: false },
                { text: "بشارة تقلا", correct: true },
                { text: "جرجي زيدان", correct: false },
                { text: "يعقوب صروف", correct: false }
            ],
            explanation: "أسس بشارة تقلا وأخوه سليم صحيفة الأهرام عام 1875."
        },
        {
            question: "ما اسم القناة الإخبارية العربية التي انطلقت عام 1996؟",
            answers: [
                { text: "العربية", correct: false },
                { text: "الجزيرة", correct: true },
                { text: "سكاي نيوز عربية", correct: false },
                { text: "الميادين", correct: false }
            ],
            explanation: "قناة الجزيرة انطلقت من قطر عام 1996."
        },
        {
            question: "من هي أول مذيعة عربية ظهرت على التلفزيون؟",
            answers: [
                { text: "سناء منصور", correct: false },
                { text: "ليلى رستم", correct: true },
                { text: "نادية صالح", correct: false },
                { text: "سامية شرابي", correct: false }
            ],
            explanation: "ليلى رستم كانت أول مذيعة عربية على شاشة التلفزيون المصري."
        },
        {
            question: "ما اسم أقدم إذاعة عربية لا تزال تبث؟",
            answers: [
                { text: "إذاعة القاهرة", correct: true },
                { text: "إذاعة بغداد", correct: false },
                { text: "إذاعة دمشق", correct: false },
                { text: "إذاعة بيروت", correct: false }
            ],
            explanation: "إذاعة القاهرة بدأت بثها عام 1934."
        },
        {
            question: "من هو صاحب مقولة الخبر مقدس والرأي حر؟",
            answers: [
                { text: "طه حسين", correct: false },
                { text: "أحمد لطفي السيد", correct: true },
                { text: "عباس العقاد", correct: false },
                { text: "محمود تيمور", correct: false }
            ],
            explanation: "أحمد لطفي السيد هو صاحب هذه المقولة الشهيرة."
        }
    ],
    world: [
        {
            question: "في أي عام ظهر أول إعلان تلفزيوني في العالم؟",
            answers: [
                { text: "1925", correct: false },
                { text: "1941", correct: true },
                { text: "1955", correct: false },
                { text: "1930", correct: false }
            ],
            explanation: "أول إعلان تلفزيوني كان لساعات Bulova عام 1941 وكلف 9 دولارات."
        },
        {
            question: "في أي بلد تم اختراع أول كاميرا سينمائية؟",
            answers: [
                { text: "أمريكا", correct: false },
                { text: "فرنسا", correct: true },
                { text: "ألمانيا", correct: false },
                { text: "بريطانيا", correct: false }
            ],
            explanation: "الأخوان Lumiere في فرنسا اخترعا السينماتوغراف عام 1895."
        },
        {
            question: "ما هي أقدم وكالة أنباء لا تزال تعمل؟",
            answers: [
                { text: "Reuters", correct: false },
                { text: "AFP", correct: true },
                { text: "AP", correct: false },
                { text: "TASS", correct: false }
            ],
            explanation: "وكالة AFP الفرنسية تأسست عام 1835 تحت اسم Havas."
        },
        {
            question: "كم يبلغ طول أطول فيلم وثائقي في التاريخ؟",
            answers: [
                { text: "120 ساعة", correct: false },
                { text: "720 ساعة", correct: true },
                { text: "360 ساعة", correct: false },
                { text: "24 ساعة", correct: false }
            ],
            explanation: "فيلم Logistics السويدي مدته 720 ساعة (30 يوماً)."
        },
        {
            question: "من اخترع أول مطبعة في العالم؟",
            answers: [
                { text: "Thomas Edison", correct: false },
                { text: "Johannes Gutenberg", correct: true },
                { text: "Leonardo da Vinci", correct: false },
                { text: "Galileo", correct: false }
            ],
            explanation: "Johannes Gutenberg اخترع المطبعة عام 1440م."
        },
        {
            question: "ما اسم أول صحيفة يومية في العالم؟",
            answers: [
                { text: "The Times", correct: false },
                { text: "The Daily Courant", correct: true },
                { text: "New York Times", correct: false },
                { text: "Le Monde", correct: false }
            ],
            explanation: "صحيفة The Daily Courant الإنجليزية صدرت عام 1702."
        },
        {
            question: "في أي عام ظهر أول راديو في العالم؟",
            answers: [
                { text: "1895", correct: true },
                { text: "1901", correct: false },
                { text: "1910", correct: false },
                { text: "1888", correct: false }
            ],
            explanation: "Marconi نجح في إرسال أول إشارة راديو عام 1895."
        },
        {
            question: "ما اسم أشهر جائزة في الصحافة الأمريكية؟",
            answers: [
                { text: "Oscar", correct: false },
                { text: "Pulitzer Prize", correct: true },
                { text: "Emmy", correct: false },
                { text: "Tony", correct: false }
            ],
            explanation: "جائزة Pulitzer Prize أنشئت عام 1917."
        },
        {
            question: "من أسس شبكة CNN الإخبارية؟",
            answers: [
                { text: "Rupert Murdoch", correct: false },
                { text: "Ted Turner", correct: true },
                { text: "Jeff Bezos", correct: false },
                { text: "Bill Gates", correct: false }
            ],
            explanation: "Ted Turner أسس CNN عام 1980 كأول قناة إخبارية 24 ساعة."
        },
        {
            question: "كم عدد الصحف التي تطبع يومياً في العالم تقريباً؟",
            answers: [
                { text: "50 ألف", correct: false },
                { text: "200 ألف", correct: false },
                { text: "500 مليون", correct: true },
                { text: "مليار", correct: false }
            ],
            explanation: "حوالي 500 مليون نسخة صحيفة تطبع يومياً حول العالم."
        }
    ]
};

// متغيرات عامة
var currentQuestions = [];
var currentQuestionIndex = 0;
var userScore = 0;
var currentCategory = "";
var timerInterval = null;
var timeLeft = 30;
var timedOut = false;

// بدء الاختبار
function startQuiz(category) {
    currentCategory = category;

    if (category === "all") {
        currentQuestions = questionsData.libya.concat(questionsData.arab, questionsData.world);
    } else {
        currentQuestions = questionsData[category].slice();
    }

    currentQuestions = shuffleArray(currentQuestions);
    currentQuestionIndex = 0;
    userScore = 0;

    document.getElementById("splashScreen").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    document.getElementById("resultScreen").style.display = "none";

    var categoryNames = {
        libya: "🇱🇾 إعلام ليبي",
        arab: "🌍 إعلام عربي",
        world: "🌎 إعلام عالمي",
        all: "🎯 جميع الأسئلة"
    };
    document.getElementById("categoryBadge").textContent = categoryNames[category];
    document.getElementById("score").textContent = "0";

    showQuestion();
}

function goHome() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    document.getElementById("splashScreen").style.display = "block";
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("resultScreen").style.display = "none";
}

function retryQuiz() {
    startQuiz(currentCategory);
}

// عرض السؤال
function showQuestion() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    timedOut = false;
    timeLeft = 30;
    document.getElementById("timerText").textContent = timeLeft;
    document.getElementById("timerCircle").classList.remove("warning");
    document.getElementById("next-btn").style.display = "none";
    document.getElementById("explanation").style.display = "none";
    document.getElementById("questionCounter").textContent = "سؤال " + (currentQuestionIndex + 1) + " من " + currentQuestions.length;

    var progress = (currentQuestionIndex / currentQuestions.length) * 100;
    document.getElementById("progressFill").style.width = progress + "%";

    var question = currentQuestions[currentQuestionIndex];
    document.getElementById("question-text").textContent = question.question;

    var answerBtns = document.getElementById("answer-buttons");
    answerBtns.innerHTML = "";
    var shuffledAnswers = shuffleArray(question.answers.slice());

    shuffledAnswers.forEach(function(answer) {
        var button = document.createElement("button");
        button.textContent = answer.text;
        button.onclick = function() {
            if (!timedOut) {
                selectAnswer(answer, question);
            }
        };
        answerBtns.appendChild(button);
    });

    startTimer();
}

// المؤقت
function startTimer() {
    timerInterval = setInterval(function() {
        timeLeft--;
        document.getElementById("timerText").textContent = timeLeft;

        if (timeLeft <= 10) {
            document.getElementById("timerCircle").classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timedOut = true;
            timeOut();
        }
    }, 1000);
}

function timeOut() {
    var answerBtns = document.getElementById("answer-buttons");
    var buttons = answerBtns.querySelectorAll("button");
    buttons.forEach(function(btn) { btn.disabled = true; });

    var question = currentQuestions[currentQuestionIndex];
    var correctAnswer = question.answers.find(function(a) { return a.correct; });

    buttons.forEach(function(btn) {
        if (btn.textContent === correctAnswer.text) {
            btn.classList.add("correct");
        }
    });

    document.getElementById("explanation").textContent = "⏰ انتهى الوقت! لم تحتسب أي نقطة. " + question.explanation;
    document.getElementById("explanation").style.display = "block";
    document.getElementById("next-btn").style.display = "block";
}

// اختيار الإجابة
function selectAnswer(selectedAnswer, question) {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    var answerBtns = document.getElementById("answer-buttons");
    var buttons = answerBtns.querySelectorAll("button");
    buttons.forEach(function(btn) { btn.disabled = true; });

    var correctAnswer = question.answers.find(function(a) { return a.correct; });

    buttons.forEach(function(btn) {
        if (btn.textContent === correctAnswer.text) {
            btn.classList.add("correct");
        }
        if (btn.textContent === selectedAnswer.text && !selectedAnswer.correct) {
            btn.classList.add("wrong");
        }
    });

    if (selectedAnswer.correct) {
        userScore++;
        document.getElementById("score").textContent = userScore;
    }

    var emoji = selectedAnswer.correct ? "✅ صحيح! " : "❌ خطأ! ";
    document.getElementById("explanation").textContent = emoji + question.explanation;
    document.getElementById("explanation").style.display = "block";
    document.getElementById("next-btn").style.display = "block";
}

// زر التالي
document.getElementById("next-btn").addEventListener("click", function() {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// النتيجة مع قسم التواصل
function showResult() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    document.getElementById("mainApp").style.display = "none";
    document.getElementById("resultScreen").style.display = "block";

    var percentage = Math.round((userScore / currentQuestions.length) * 100);
    document.getElementById("resultScore").textContent = userScore + " / " + currentQuestions.length;

    var emoji, title, message;

    if (percentage >= 90) {
        emoji = "🏆";
        title = "ياودي ماليكش حل";
    } else if (percentage >= 70) {
        emoji = "🌟";
        title = "خوذ نجمة";
    } else if (percentage >= 50) {
        emoji = "👐";
        title = "المهم ناجح";
    } else {
        title = "يا فاشل";
    }

    document.getElementById("resultEmoji").textContent = emoji;
    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMessage").textContent = message;
}

// دالة الخلط
function shuffleArray(array) {
    var newArray = array.slice();
    for (var i = newArray.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = newArray[i];
        newArray[i] = newArray[j];
        newArray[j] = temp;
    }
    return newArray;
}