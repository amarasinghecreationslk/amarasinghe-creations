
/* ==========================================
   LEO AI - COMMUNICATION ENGINE
   Version 1.0
========================================== */

"use strict";

const LEO = {
    name: "LEO",
    version: "1.0.0",
    owner: "OWNER",

    status: "ONLINE",

    isThinking: false,

    settings: {
        maxMessageLength: 2000
    }
};


/* ==========================================
   DOM ELEMENTS
========================================== */

const elements = {
    form: document.getElementById("chatForm"),
    input: document.getElementById("messageInput"),
    conversation: document.getElementById("conversation"),
    typing: document.getElementById("typingIndicator"),

    clock: document.getElementById("clock"),

    core: document.getElementById("aiCore"),
    coreStatus: document.getElementById("coreStatus"),
    coreDescription: document.getElementById("coreDescription"),

    systemStatus: document.getElementById("systemStatus"),

    quickActions: document.querySelectorAll(".action-button")
};


/* ==========================================
   SYSTEM INITIALIZATION
========================================== */

function initializeLEO() {

    console.log("LEO AI Initializing...");

    updateClock();

    setInterval(updateClock, 1000);

    elements.form.addEventListener("submit", handleMessage);

    elements.quickActions.forEach(button => {

        button.addEventListener("click", () => {

            const command = button.dataset.command;

            if (command) {
                sendMessage(command);
            }

        });

    });

    if (elements.systemStatus) {
        elements.systemStatus.textContent = "SYSTEM ONLINE";
    }

    setCoreState("STANDBY");

    console.log("LEO AI Interface Ready.");

}


/* ==========================================
   CLOCK ENGINE
========================================== */

function updateClock() {

    if (!elements.clock) return;

    const now = new Date();

    elements.clock.textContent =
        now.toLocaleTimeString("en-GB", {
            hour12: false
        });

}


/* ==========================================
   MESSAGE HANDLING
========================================== */

function handleMessage(event) {

    event.preventDefault();

    const message = elements.input.value.trim();

    if (!message) return;

    sendMessage(message);

}


function sendMessage(message) {

    if (LEO.isThinking) return;

    message = String(message).trim();

    if (!message) return;

    if (message.length > LEO.settings.maxMessageLength) {
        addMessage("Please keep your message under 2000 characters.", "leo");
        return;
    }

    addMessage(message, "user");

    elements.input.value = "";

    processCommand(message);

}


/* ==========================================
   CHAT DISPLAY ENGINE
========================================== */

function addMessage(message, sender) {

    const wrapper = document.createElement("div");

    wrapper.className =
        sender === "user"
            ? "chat-message user-message"
            : "chat-message leo-message";

    const avatar = document.createElement("div");

    avatar.className = "message-avatar";

    avatar.textContent =
        sender === "user" ? "U" : "L";

    const content = document.createElement("div");

    content.className = "message-content";

    const name = document.createElement("span");

    name.className = "message-sender";

    name.textContent =
        sender === "user" ? "OWNER" : "LEO AI";

    const text = document.createElement("p");

    text.textContent = message;

    content.appendChild(name);
    content.appendChild(text);

    wrapper.appendChild(avatar);
    wrapper.appendChild(content);

    elements.conversation.appendChild(wrapper);

    elements.conversation.scrollTop =
        elements.conversation.scrollHeight;

}


/* ==========================================
   THINKING ENGINE
========================================== */

function setThinking(value) {

    LEO.isThinking = value;

    if (elements.typing) {
        elements.typing.classList.toggle("active", value);
    }

    if (value) {
        setCoreState("PROCESSING");
    } else {
        setCoreState("STANDBY");
    }

}


/* ==========================================
   CORE STATUS ENGINE
========================================== */

function setCoreState(state) {

    if (!elements.coreStatus) return;

    const states = {

        STANDBY: {
            title: "LEO IS STANDING BY",
            description: "Waiting for your command."
        },

        PROCESSING: {
            title: "LEO IS PROCESSING",
            description: "Analyzing your request..."
        },

        ACTIVE: {
            title: "LEO IS ACTIVE",
            description: "Ready to assist you."
        }

    };

    const current = states[state] || states.STANDBY;

    elements.coreStatus.textContent = current.title;

    elements.coreDescription.textContent = current.description;

}


/* ==========================================
   COMMAND PROCESSING
========================================== */

async function processCommand(message) {

    setThinking(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    const response = generateLocalResponse(message);

    addMessage(response, "leo");

    setThinking(false);

}


/* ==========================================
   TEMPORARY LOCAL RESPONSE ENGINE

   This is NOT the real AI brain.
   AI model integration will be added later.
========================================== */

function generateLocalResponse(message) {

    const text = message.toLowerCase();

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {

        return "Hello, Owner. I am online and ready to assist you.";

    }


    if (
        text.includes("who are you") ||
        text.includes("your name")
    ) {

        return "I am LEO, your private personal AI assistant. My full AI brain is currently under development.";

    }


    if (
        text.includes("what can you do") ||
        text.includes("capabilities")
    ) {

        return "My planned capabilities include AI conversation, voice interaction, memory, vision, internet research and computer automation.";

    }


    if (
        text.includes("system status") ||
        text.includes("status")
    ) {

        return "LEO Interface: ONLINE. Communication Engine: ACTIVE. Real AI Brain: NOT CONNECTED YET.";

    }


    if (
        text.includes("thank you") ||
        text.includes("thanks")
    ) {

        return "You're welcome, Owner. Always ready to help.";

    }


    if (
        text.includes("good morning")
    ) {

        return "Good morning, Owner. I hope you have a productive day.";

    }


    if (
        text.includes("good night")
    ) {

        return "Good night, Owner. LEO will be ready when you return.";

    }


    return "I received your command, Owner. My temporary response engine cannot understand this request yet. The real AI Brain will be connected in a future development stage.";

}


/* ==========================================
   START SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeLEO();

});
