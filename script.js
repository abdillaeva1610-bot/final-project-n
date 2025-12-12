alert("NEW script.js loaded");
const TOPICS = [
  {
    id: "html",
    title: "HTML",
    info: "HTML creates the structure of a web page using tags.",
    reward: 15,
    questions: [
      {
        q: "What is the main purpose of HTML?",
        options: ["Styling", "Structure", "Logic", "Database"],
        correct: 1,
        explain: "HTML defines the structure of a web page."
      },
      {
        q: "Which tag is used for the largest heading?",
        options: ["<p>", "<h6>", "<h1>", "<head>"],
        correct: 2,
        explain: "<h1> is the largest heading tag."
      },
      {
        q: "Which tag creates a link?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1,
        explain: "<a> tag is used to create links."
      },
      {
        q: "HTML files usually have which extension?",
        options: [".css", ".js", ".html", ".java"],
        correct: 2,
        explain: "HTML files end with .html."
      }
    ]
  },

  {
    id: "css",
    title: "CSS",
    info: "CSS controls design, colors, layout, and fonts.",
    reward: 15,
    questions: [
      {
        q: "What does CSS stand for?",
        options: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style System",
          "Color Style Sheets"
        ],
        correct: 1,
        explain: "CSS stands for Cascading Style Sheets."
      },
      {
        q: "Which property changes text color?",
        options: ["font", "background", "color", "style"],
        correct: 2,
        explain: "The color property changes text color."
      },
      {
        q: "Which symbol selects a class?",
        options: ["#", ".", "*", "&"],
        correct: 1,
        explain: "Classes are selected using a dot (.)."
      },
      {
        q: "Which CSS property controls layout alignment?",
        options: ["display", "align-items", "margin", "float"],
        correct: 1,
        explain: "align-items is used in flexbox layouts."
      }
    ]
  },

  {
    id: "js",
    title: "JavaScript",
    info: "JavaScript adds logic and interactivity.",
    reward: 20,
    questions: [
      {
        q: "What is JavaScript mainly used for?",
        options: ["Styling", "Structure", "Interactivity", "Hosting"],
        correct: 2,
        explain: "JavaScript adds logic and interactivity."
      },
      {
        q: "Which keyword creates a variable?",
        options: ["int", "var", "define", "make"],
        correct: 1,
        explain: "var (or let/const) creates variables."
      },
      {
        q: "Which function shows a popup?",
        options: ["console.log()", "prompt()", "alert()", "print()"],
        correct: 2,
        explain: "alert() shows a popup message."
      },
      {
        q: "Which event runs code on button click?",
        options: ["onload", "onhover", "onclick", "onsubmit"],
        correct: 2,
        explain: "onclick runs when a button is clicked."
      }
    ]
  },

  {
    id: "internet",
    title: "Internet",
    info: "Internet connects browsers and servers.",
    reward: 20,
    questions: [
      {
        q: "What does HTTP stand for?",
        options: [
          "HyperText Transfer Protocol",
          "High Text Transfer Program",
          "Hyper Tool Text Process",
          "Host Transfer Protocol"
        ],
        correct: 0,
        explain: "HTTP is HyperText Transfer Protocol."
      },
      {
        q: "Who sends the request?",
        options: ["Server", "Browser", "Database", "API"],
        correct: 1,
        explain: "The browser sends requests."
      },
      {
        q: "What does a server do?",
        options: [
          "Displays the page",
          "Sends requests",
          "Responds to requests",
          "Stores cookies only"
        ],
        correct: 2,
        explain: "Servers respond to client requests."
      },
      {
        q: "Which status code means success?",
        options: ["404", "500", "200", "301"],
        correct: 2,
        explain: "200 means success."
      }
    ]
  },

  {
    id: "api",
    title: "API",
info: "API allows applications to communicate.",
    reward: 25,
    questions: [
      {
        q: "What is an API?",
        options: [
          "Programming language",
          "Design tool",
          "Communication interface",
          "Database"
        ],
        correct: 2,
        explain: "API allows programs to communicate."
      },
      {
        q: "Which JS function is used for APIs?",
        options: ["alert()", "fetch()", "log()", "print()"],
        correct: 1,
        explain: "fetch() is used for API requests."
      },
      {
        q: "API data is often returned as?",
        options: ["HTML", "CSS", "JSON", "XML only"],
        correct: 2,
        explain: "JSON is commonly used."
      },
      {
        q: "Which method gets data?",
        options: ["POST", "DELETE", "GET", "PUT"],
        correct: 2,
        explain: "GET retrieves data."
      }
    ]
  }
];

// ---------- LOGIC ----------
let user = "";
let points = 0;
let completed = [];
let topic = null;
let qIndex = 0;

function $(id) { return document.getElementById(id); }

function login() {
  user = $("username").value.trim();
  if (!user) return alert("Enter your name");

  const data = JSON.parse(localStorage.getItem(user)) || { points: 0, completed: [] };
  points = data.points;
  completed = data.completed;

  $("points").innerText = points;
  showTopics();
}

function save() {
  localStorage.setItem(user, JSON.stringify({ points, completed }));
}

function showTopics() {
  $("topics").innerHTML = "";
  TOPICS.forEach(t => {
    const div = document.createElement("div");
    div.className = "topic";
    div.innerHTML = `<b>${t.title}</b><br>
      ${completed.includes(t.id) ? "✅ Completed" : "Reward: " + t.reward}`;
    div.onclick = () => openTopic(t);
    $("topics").appendChild(div);
  });
}

function openTopic(t) {
  topic = t;
  qIndex = 0;
  $("title").innerText = t.title;
  $("info").innerText = t.info;
  showQuestion();
}

function showQuestion() {
  const q = topic.questions[qIndex];
  $("question").innerText = "Question " + (qIndex + 1) + ": " + q.q;
  $("answers").innerHTML = "";
  $("message").innerText = "";

  q.options.forEach((o, i) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.innerText = o;
    btn.onclick = () => checkAnswer(i);
    $("answers").appendChild(btn);
  });
}

function checkAnswer(i) {
  const q = topic.questions[qIndex];
  if (i === q.correct) {
    $("message").innerText = "✅ Correct! " + q.explain;
    qIndex++;
    if (qIndex < topic.questions.length) {
      setTimeout(showQuestion, 1200);
    } else {
      if (!completed.includes(topic.id)) {
        completed.push(topic.id);
        points += topic.reward;
        save();
        $("points").innerText = points;
      }
      $("message").innerText = "🎉 Chapter completed!";
      showTopics();
    }
  } else {
    $("message").innerText = "❌ Wrong. " + q.explain;
  }
}