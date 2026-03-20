const courses=[
    {
        name:"HTML",
        lessons:["Basics","Elements & Tags","Forms","Semantic HTML"]
    },
    {
        name:"CSS",
        lessons:["Selectors","Box Model","Layout","Responsive Design"]
    },
    {
        name:"JavaScript",
        lessons:["Syntax & Variables","Functions","DOM Manipulation","Async & Fetch"]
    },
    {
        name:"React",
        lessons:["Components","Props & State","Hooks","Routing"]
    },
    {
        name:"Node.js",
        lessons:["Modules","File System","Express","APIs"]
    },
    {
        name:"Python",
        lessons:["Syntax & Variables","Data Structures","Modules","OOP"]
    },
    {
        name:"Java",
        lessons:["Syntax & Types","OOP","Collections","Streams"]
    },
    {
        name:"Java Full-Stack",
        lessons:["Java Backend","Spring Boot","Frontend Basics","Deployment"]
    }
]
const quizQuestions = {
    "HTML": [
        {
            question: "What does HTML stand for?",
            options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink and Text Markup Language", "Hyper Tool Multi Language"],
            answer: 0
        },
        {
            question: "Which attribute defines a link destination?",
            options: ["src", "href", "link", "dest"],
            answer: 1
        }
    ],
    "CSS": [
        {
            question: "Which property changes the text color?",
            options: ["background", "font-size", "color", "padding"],
            answer: 2
        },
        {
            question: "What does 'flex' relate to?",
            options: ["Typography", "Flexbox layout", "Animations", "Colors"],
            answer: 1
        }
    ],
    "JavaScript": [
        {
            question: "Which keyword declares a variable in modern JS?",
            options: ["var", "let", "def", "dim"],
            answer: 1
        },
        {
            question: "How do you select an element with id 'app'?",
            options: ["getElementById('app')", "querySelector('.app')", "getElementsByClassName('app')", "select('#app')"],
            answer: 0
        }
    ],
    "React": [
        {
            question: "What is a component in React?",
            options: ["A database", "A reusable UI building block", "A CSS file", "A server"],
            answer: 1
        },
        {
            question: "Which hook is used for state in a functional component?",
            options: ["useState", "useEffect", "useReducer", "useContext"],
            answer: 0
        }
    ],
    "Node.js": [
        {
            question: "Node.js runtime is built on which engine?",
            options: ["SpiderMonkey", "V8", "Chakra", "Java"],
            answer: 1
        },
        {
            question: "Which module is commonly used to create a web server?",
            options: ["http", "fs", "path", "os"],
            answer: 0
        }
    ],
    "Python": [
        {
            question: "Which symbol starts a comment in Python?",
            options: ["//", "#", "--", "/*"],
            answer: 1
        },
        {
            question: "Which keyword defines a function in Python?",
            options: ["function", "def", "fun", "define"],
            answer: 1
        }
    ],
    "Java": [
        {
            question: "Which keyword is used to create a class in Java?",
            options: ["class", "struct", "module", "def"],
            answer: 0
        },
        {
            question: "What is the entry point method for Java applications?",
            options: ["main()", "start()", "run()", "init()"],
            answer: 0
        }
    ],
    "Java Full-Stack": [
        {
            question: "Which framework is commonly used for Java backend APIs?",
            options: ["Spring Boot", "Django", "Rails", "Laravel"],
            answer: 0
        },
        {
            question: "A full-stack app usually includes both frontend and backend. True or False?",
            options: ["True", "False"],
            answer: 0
        }
    ]
};