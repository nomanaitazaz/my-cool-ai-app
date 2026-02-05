function sendMessage() {
    const inputField = document.getElementById("userInput");
    let input = inputField.value;
    if (!input) return;

    const messages = document.getElementById("messages");

    // Display user message
    let userMsg = document.createElement("div");
    userMsg.className = "message user";
    userMsg.innerText = input;
    messages.appendChild(userMsg);

    inputField.value = "";

    // AI response
    let aiMsg = document.createElement("div");
    aiMsg.className = "message ai";

    input = input.toLowerCase();

    const helloResponses = ["Hello! 😄", "Hi there! 👋", "Hey! How are you?"];
    const nameResponses = ["I am Cool AI 🤖", "You can call me CoolAI 😎"];
    const howAreYouResponses = ["I am fine! 😄", "Feeling great! 🤩", "Awesome! 💪"];
    const unknownResponses = ["I am learning 😅", "Can you ask differently? 🤔", "Interesting... 😎"];

    if(input.includes("hello") || input.includes("hi")) {
        aiMsg.innerText = helloResponses[Math.floor(Math.random() * helloResponses.length)];
    } else if(input.includes("your name")) {
        aiMsg.innerText = nameResponses[Math.floor(Math.random() * nameResponses.length)];
    } else if(input.includes("how are you")) {
        aiMsg.innerText = howAreYouResponses[Math.floor(Math.random() * howAreYouResponses.length)];
    } else if(input.includes("calculate")) {
        try {
            let expression = input.replace("calculate", "").trim();
            let result = eval(expression);
            aiMsg.innerText = `Result: ${result} 🧮`;
        } catch {
            aiMsg.innerText = "Invalid calculation 😅";
        }
    } else if(input.includes("quote")) {
        const quotes = ["Believe in yourself! 💪", "Keep learning every day! 📚", "Stay positive! 🌞"];
        aiMsg.innerText = quotes[Math.floor(Math.random() * quotes.length)];
    } else {
        aiMsg.innerText = unknownResponses[Math.floor(Math.random() * unknownResponses.length)];
    }

    messages.appendChild(aiMsg);
    messages.scrollTop = messages.scrollHeight;
}
