// Cкопіюй код з минулого уроку
// Cкопіюй код з минулого уроку
document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
    const questions = [
        {
            question: "1.Як називається одиниця відстані, що дорівнює середній відстані від Землі до Сонця?",
            answers: ["А) Світловий рік", "Б)Парсек", "В) Астрономічна одиниця", "Г) Космічна миля"],
            correct: 2
        },
               {
            question: "2. Який хімічний елемент переважає у складі Сонця",
            answers: [" А) Гелій", "Б) Гідроген", "В) Оксиген (кисень)", "Г) Карбон"],
            correct: 1
        },
        {
            question: "3. Як називається точка орбіти планети, найближча до Сонця?",
            answers: ["А) Афелій", "Б) Перигей", "В) Зеніт", "Г) Перигелій"],
            correct: 3
        },
        {
            question: "Який космічний об'єкт утворюється на фінальній стадії еволюції надмасивних зірок і має настільки сильне тяжіння, що його не може покинути навіть світло?",
            answers: ["А) Білий карлик", "Б) Нейтронна зоря", " В) Чорна діра", "Г) Червоний гігант"],
            correct: 2
        },
         {
            question: "5. Хто сформулював три закони руху планет навколо Сонця?",
            answers: ["А) Галілео Галілей", " Б) Йоганн Кеплер", "В) Микола Коперник", "Г) Ісаак Ньютон"],
            correct: 1
        },
                 {
            question: "6. Як називається пояс малих небесних тіл, розташований між орбітами Марса та Юпітера?",
            answers: [" А) Пояс Койпера", "Б) Хмара Оорта", "В) Пояс астероїдів", "Г) Кільця Сатурна"],
            correct: 2
        },
                 {
            question: "7. Чому дорівнює перша космічна швидкість для Землі (приблизно)?",
            answers: [" А) 7,9 км/с", " Б) 11,2 км/с", "В) 3,5 км/с", "Г) 16,7 км/с"],
            correct: 0
        },
                 {
            question: "8. Як називається найближча до Сонця зоряна система?",
            answers: ["А) Сіріус", "Б) Бетельгейзе", "В) Полярна зоря", "Г) Альфа Центавра"],
            correct: 3
        },
                 {
            question: "9. Яка планета Сонячної системи обертається навколо своєї осі «лежачи на боці» (нахил осі майже 98°)?",
            answers: ["А) Нептун", "Б) Уран", " В) Венера", " Г) Сатурн"],
            correct: 1
        },
                 {
            question: "10. Як називається гіпотетична сфера на околицях Сонячної системи, яка є джерелом довгоперіодичних комет?",
            answers: ["А) Хмара Оорта", "Б) Туманність Оріона", " В) Пояс Койпера", "Г) Магелланова Хмара"],
            correct: 0
        },
                 {
            question: "11. Яка найвідоміша комета повертається до Сонця кожні 75–76 років?",
            answers: ["А) Комета Галлея", "Б) Комета Шумейкерів — Леві", "В) Комета Гейла — Боппа", "Г) Комета Енке"],
            correct: 0
        },
                 {
            question: "12. Як називається явище повного або часткового перекриття Сонця Місяцем для спостерігача із Землі?",
            answers: ["А) Місячне затемнення", "Б) Парад планет", "В) Сонячне затемнення", " Г) Рівнодення"],
            correct: 2
        },
        
        
        //   Додай свої запитання
    ];
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');

    let questionIndex = 0;
    let score = 0;
    let timer = 25; 
    const timerDisplay = document.querySelector('#timer');
    let interval; 
    
    function showQuestion(question) {

        clearInterval(interval); 
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    showQuestion(questions[questionIndex]);
   
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }
    
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
       
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
    
        setTimeout(nextQuestion, 1000);
    }


    
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        const finalScore = document.querySelector('#final-score');
        finalScore.innerText = score;
    }
    // Завдання 3 - Керування екранами (JS)
    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        showQuestion(questions[questionIndex]);
    }

    startBtn.addEventListener('click', startGame);


  
    function startTimer() {
        timer = 25;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });

});

