const exercises = {
    beginner: [
        {
            title: 'Hello World',
            description: 'Write a function that returns "Hello, World!"',
            solution: 'function helloWorld() { return "Hello, World!"; }'
        },
        {
            title: 'Sum Two Numbers',
            description: 'Write a function that takes two numbers and returns their sum.',
            solution: 'function sum(a, b) { return a + b; }'
        }
    ],
    intermediate: [
        {
            title: 'Factorial',
            description: 'Write a recursive function to calculate factorial of a number.',
            solution: 'function factorial(n) { if (n <= 1) return 1; return n * factorial(n-1); }'
        },
        {
            title: 'Array Filter',
            description: 'Write a function that filters even numbers from an array.',
            solution: 'function filterEven(arr) { return arr.filter(num => num % 2 === 0); }'
        }
    ],
    advanced: [
        {
            title: 'Binary Search',
            description: 'Implement binary search on a sorted array.',
            solution: 'function binarySearch(arr, target) { let left = 0, right = arr.length - 1; while (left <= right) { let mid = Math.floor((left + right) / 2); if (arr[mid] === target) return mid; if (arr[mid] < target) left = mid + 1; else right = mid - 1; } return -1; }'
        },
        {
            title: 'Promise Chain',
            description: 'Create a promise chain that resolves with a message.',
            solution: 'function promiseChain() { return Promise.resolve("Start").then(msg => msg + " -> Middle").then(msg => msg + " -> End"); }'
        }
    ]
};

function generateExercise() {
    const difficulty = document.getElementById('difficulty').value;
    const exerciseList = exercises[difficulty];
    const randomExercise = exerciseList[Math.floor(Math.random() * exerciseList.length)];

    const output = `
        <h4>${randomExercise.title}</h4>
        <p>${randomExercise.description}</p>
        <details>
            <summary>Show Solution</summary>
            <pre><code>${randomExercise.solution}</code></pre>
        </details>
    `;

    document.getElementById('exerciseOutput').innerHTML = output;
}

document.getElementById('generateExerciseBtn').addEventListener('click', generateExercise);