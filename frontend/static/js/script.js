const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const newChat = document.getElementById("newChat");

// Add user message
function addUserMessage(message) {
    const messageDiv = document.createElement("div");
    messageDiv.className = "user-message";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    messageDiv.appendChild(paragraph);
    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Add bot message
function addBotMessage(message) {
    const messageDiv = document.createElement("div");
    messageDiv.className = "bot-message";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "k";

    const content = document.createElement("div");
    content.className = "message-content";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    content.appendChild(paragraph);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Demo chatbot responses
function getBotResponse(message) {

    message = message.toLowerCase();

    if (
        message.includes("hello") ||
        message.includes("hi") ||
        message.includes("hey")
    ) {
        return "Hello! Welcome to KINZO. What are you looking for today?";
    }

    else if (
        message.includes("recommend") ||
        message.includes("suggest")
    ) {
        return "Of course! I can help you find products that match your needs. Tell me your preferred category, features or budget.";
    }

    else if (
        message.includes("price") ||
        message.includes("cost")
    ) {
        return "I can help you explore product prices. Which product would you like to know more about?";
    }

    else if (
        message.includes("feature") ||
        message.includes("details")
    ) {
        return "I'd be happy to help! Tell me the product name, and I'll help you explore its features.";
    }

    else if (
        message.includes("product") ||
        message.includes("find")
    ) {
        return "Let's find something suitable! Tell me what type of product you're interested in and your approximate budget.";
    }

    else {
        return "Thanks for sharing! I'm here to help you discover products. Could you tell me a little more about what you're looking for?";
    }
}

// Send message
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addUserMessage(message);

    userInput.value = "";

    setTimeout(function() {

        const response = getBotResponse(message);

        addBotMessage(response);

    }, 600);

});

// Suggested questions
document.querySelectorAll(".suggestion").forEach(function(button) {

    button.addEventListener("click", function() {

        const message = button.textContent.trim();

        addUserMessage(message);

        setTimeout(function() {

            addBotMessage(getBotResponse(message));

        }, 600);

    });

});

// Start new chat
newChat.addEventListener("click", function() {

    chatMessages.innerHTML = `
        <div class="bot-message">
            <div class="message-avatar">k</div>

            <div class="message-content">
                <p>Hey there! Welcome back to KINZO! ✨</p>
                <p>What would you like to discover today?</p>
            </div>
        </div>
    `;

});
