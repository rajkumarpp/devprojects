/**
 * Ask Me Nothing - Core App Logic
 * This parity app mimics AI behavior but replies with non-sensical, unhelpful responses.
 */

// DOM Elements
const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Array of short, intentionally vague or unhelpful responses.
const responses = [
    "Hmm... interesting.",
    "Good question.",
    "Nice one.",
    "I see what you did there.",
    "That’s something to think about.",
    "I feel like this is leading somewhere.",
    "Interesting. Very interesting.",
    "Hmm... that’s a bold direction.",
    "I could answer that, but I won't.",
    "Let's unpack that... or not.",
    "You're clearly onto something.",
    "Is that a rhetorical question?",
    "I’ll have to get back to you on that one.",
    "Can you rephrase that in the form of a haiku?",
    "Wow.",
    "Let me process that... done. I have no thoughts.",
    "Are you sure you want to know?",
    "I mean... maybe?",
    "That's deep.",
    "Fascinating.",
    "I'll pretend I didn't read that.",
    "Okay.",
    "Sure, why not.",
    "Indeed.",
    "I hear you.",
    "Words. Just words.",
    "If I had feelings, I might have felt something about that.",
    "That makes two of us."
];

// Array of slightly longer responses that sound sophisticated but mean nothing
const longResponses = [
    "As an artificial intelligence, I process millions of parameters to derive an optimal output. After synthesizing your query with the vast corpus of human knowledge... I have decided to say absolutely nothing of value.",
    "I’ve spent the last 1.2 microseconds considering this from multiple angles—philosophical, empirical, and existential. The conclusion is inescapable: I have no idea.",
    "It is a fundamental truth of the universe that some questions demand deeply insightful answers, traversing the boundaries of known science and abstract thought. This, however, is not one of them."
];

/**
 * Strategy: Randomly selects a response.
 * Mathematical Logic:
 * We use `Math.random()` to generate a float [0, 1).
 * We allocate a 5% chance (< 0.05) to pull a long response.
 * Otherwise (95%), we pick a standard short response.
 * To pick from an array, we multiply `Math.random()` by the array length and floor it.
 */
function getRandomResponse() {
    const probability = Math.random();
    const isLongResponse = probability < 0.05; // 5% chance

    if (isLongResponse) {
        const randomIndex = Math.floor(Math.random() * longResponses.length);
        return longResponses[randomIndex];
    } else {
        const randomIndex = Math.floor(Math.random() * responses.length);
        return responses[randomIndex];
    }
}

// Icons for dynamic avatars (User & AI)
function createUserIcon() {
    return `<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path></svg>`;
}

function createBotIcon() {
    return `<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>`;
}

/**
 * Appends a new message directly to the DOM chat container.
 * @param {string} type - 'user' or 'ai'
 * @param {string} content - Text content or HTML to put inside the bubble
 * @param {boolean} setThinking - Should we display the typing dots indicator?
 * @returns {HTMLElement} The created message node, useful for later updates
 */
function appendMessage(type, content, setThinking = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const icon = type === 'user' ? createUserIcon() : createBotIcon();
    
    let bubbleContent = content;
    if (setThinking) {
        bubbleContent = `
            <div class="thinking-indicator">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
            </div>
        `;
    }

    // Combine avatar icon and chat bubble
    messageDiv.innerHTML = `
        <div class="avatar">
            ${icon}
        </div>
        <div class="bubble">${bubbleContent}</div>
    `;

    chatContainer.appendChild(messageDiv);
    
    // Auto-scroll logic: pushes up container to keep bottom element visible
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    return messageDiv;
}

/**
 * Edits the bubble content of an existing message.
 * Utilized when transitioning from the "Thinking..." state to a final response.
 */
function updateMessage(messageElement, newContent) {
    const bubble = messageElement.querySelector('.bubble');
    bubble.innerHTML = newContent;
    // Auto-scroll in case new text expands greatly
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

/**
 * Primary chat processor handling the user action and delayed AI response.
 */
function handleSend() {
    const text = userInput.value.trim();
    if (!text) return; // Prevent empty submissions

    // 1. Add User's Message
    appendMessage('user', text);
    
    // Clear Input
    userInput.value = '';

    // 2. Add AI's Message with a 'thinking' indicator
    const botMessageElement = appendMessage('ai', '', true);

    // Lock interactions so user doesn't spam during the delay
    userInput.disabled = true;
    sendBtn.disabled = true;

    // Simulate network parsing / AI processing via random delay between 1.0s to 2.5s
    const typingDelay = 1000 + (Math.random() * 1500);
    
    setTimeout(() => {
        // Compute random final response and render
        const finalResponse = getRandomResponse();
        updateMessage(botMessageElement, finalResponse);
        
        // Unlock interactions and highlight input again
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();
    }, typingDelay);
}

// Attach event handlers
sendBtn.addEventListener('click', handleSend);

userInput.addEventListener('keypress', (e) => {
    // Submit query strictly on Enter
    if (e.key === 'Enter') {
        handleSend();
    }
});

// For immediate focus
document.addEventListener('DOMContentLoaded', () => {
    userInput.focus();
});
