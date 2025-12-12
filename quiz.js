//display questions

const questions = [
    { q: "1.) HTML stands for?", 
      opts: ["Hyper Text Markup Language", "High Transfer Markup Level", "Home Tool Marking Language", "Hyperlink Text Mode Language"], 
      ans: 0 
    },

    { q: "2.) CSS is mainly used for?", 
      opts: ["Styling web pages", "Storing data", "Backend operations", "Compiling code"], 
      ans: 0 
    },

    { q: "3.) JavaScript is a ______ language.", 
      opts: ["Styling", "Markup", "Programming", "Database"], 
      ans: 2 
    },

    { q: "4.) Which of these is a frontend framework?", 
      opts: ["React", "MongoDB", "MySQL", "Express"], 
      ans: 0 
    },

    { q: "5.) Which company created JavaScript?", 
      opts: ["Google", "Netscape", "Microsoft", "Apple"], 
      ans: 1 
    },

    { q: "6.) Which variable keyword allows reassignment?", 
      opts: ["const", "readonly", "let", "static"], 
      ans: 2 
    },

    { q: "7.) Which of these is NOT a programming language?", 
      opts: ["Python", "Java", "HTML", "C++"], 
      ans: 2 
    },

    { q: "8.) What does API stand for?", 
      opts: ["Application Programming Interface", "Advanced Processing Input", "Active Program Instruction", "App Program Integration"], 
      ans: 0 
    },

    { q: "9.) Which is used to manage versions of code?", 
      opts: ["Photoshop", "Git", "Chrome", "Figma"], 
      ans: 1 
    },

    { q: "10.) Which of these is a database?", 
      opts: ["Node.js", "React", "MySQL", "Angular"], 
      ans: 2 
    },

    { q: "11.) Which symbol is used for single-line comments in JavaScript?", 
      opts: ["Double slash", "Hash", "Percent", "Dollar"], 
      ans: 0 
    },

    { q: "12.) Which language runs in the browser?", 
      opts: ["Python", "Java", "C", "JavaScript"], 
      ans: 3 
    },

    { q: "13.) JSON is mainly used for?", 
      opts: ["Styling elements", "Storing and transporting data", "Image editing", "Audio processing"], 
      ans: 1 
    },

    { q: "14.) Which of these is a backend technology?", 
      opts: ["React", "Bootstrap", "Node.js", "Tailwind"], 
      ans: 2 
    },

    { q: "15.) What is the correct term for fixing bugs in code?", 
      opts: ["Cleaning", "Debugging", "Rebuilding", "Refactoring"], 
      ans: 1 
    }
];

let index = 0;
let score = 0;
let selectedOption = null;
let timerInterval;

// HTML Elements

const qBox = document.getElementById("question");
const msg = document.getElementById("msg");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const timeBar = document.getElementById("timeBar");

// Options for questions

const opts = [
    document.getElementById("opt1"),
    document.getElementById("opt2"),
    document.getElementById("opt3"),
    document.getElementById("opt4")
];

// Load question

function loadQuestion() {
    selectedOption = null;
    submitBtn.disabled = false;
    nextBtn.disabled = true;
    msg.innerHTML = "";

    opts.forEach(btn => {
        btn.disabled = false;
        btn.style.background = "#eee";
    });

    let q = questions[index];
    qBox.innerHTML = q.q;

    opts.forEach((btn, i) => {
        btn.innerHTML = q.opts[i];
        btn.onclick = () => selectOption(i);
    });

    timeBar.style.width = "100%";
    timeBar.classList.remove("time-warning", "time-blink", "time-pulse");
    timeBar.style.backgroundColor=" #07d529ff";

    startTimer();
}

// Timer bar

function startTimer() {
    let time = 15; 
    timeBar.style.width = "100%";

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        time--;
        timeBar.style.width = (time / 15) * 100 + "%";

        //turn red when time < 5
         
        if(time<=5){

            timeBar.classList.add("time-blink", "time-pulse");
            timeBar.style.backgroundColor="red";
        }
        if (time <= 0) {
            clearInterval(timerInterval);
            disableOptions();
            msg.innerHTML = "Time Up!";
            msg.style.color = "red";
            msg.style.textAlign = "center";
            msg.style.fontFamily = 'Arial, Helvetica, sans-serif';
            msg.style.fontSize = "20px";
            msg.style.marginBottom = "5px";
            nextBtn.disabled = false;
            submitBtn.disabled = true;
        }
    }, 1000);
}

function selectOption(i) {
    selectedOption = i;

    opts.forEach(btn => btn.disabled = true);  // disable all
    opts[i].style.background = "#248af0ff";      // highlight choice

    submitBtn.disabled = false;
}

function disableOptions() {
    opts.forEach(btn => btn.disabled = true);
}

// submit button functions

submitBtn.onclick = function () {

    if (selectedOption === null) {
        msg.innerHTML = "Please select an option !";
        msg.style.color = "red";
        msg.style.textAlign = "center";
            msg.style.fontFamily = 'Arial, Helvetica, sans-serif';
            msg.style.fontSize = "20px";
            msg.style.marginBottom = "5px";

            msg.classList.add("shake" );

            setTimeout(() => {
            msg.classList.remove("shake");
        }, 600);

        return;
    }

    clearInterval(timerInterval);

    let correct = questions[index].ans;

    //mark correct option to green

    opts[correct].style.backgroundColor=" #00ff2a";

    //mark wrong answer as red
    
    if(selectedOption!==correct){
        opts[selectedOption].style.backgroundColor="red";
    }

    // if selected is correct or wrong

    if (selectedOption === correct) {
        score++;
        msg.innerHTML = "Correct Answer !";
        msg.style.color = "lightgreen";
            msg.style.textAlign = "center";
            msg.style.fontFamily = 'Arial, Helvetica, sans-serif';
            msg.style.fontSize = "20px";
            msg.style.marginBottom = "5px";
    } else {
        msg.innerHTML = "Wrong answer ! Correct: " + questions[index].opts[correct];
        msg.style.color = "red";
            msg.style.textAlign = "center";
            msg.style.fontFamily = 'Arial, Helvetica, sans-serif';
            msg.style.fontSize = "20px";
            msg.style.marginBottom = "5px";
    }

    nextBtn.disabled = false;
    submitBtn.disabled = true;
};

//next button function

nextBtn.onclick = () => {
    index++;

    if (index >= questions.length) {
        localStorage.setItem("quizScore", score);
        window.location.href = "result.html";
    } else {
        loadQuestion();
    }

};

// Start game
loadQuestion();
