
const API_URL = "http://localhost:8080/darija-translator/rest/api/translate";

const sourceText = document.getElementById("sourceText");
const translateBtn = document.getElementById("translateBtn");
const result = document.getElementById("result");
const status = document.getElementById("status");
const speakBtn = document.getElementById("speakBtn");

// Keep credentials in memory while this panel is open.
let credentials = null;

// Load selected text when the panel opens.
async function loadSelectedText() {
    const data = await chrome.storage.session.get("selectedText");

    if (data.selectedText) {
        sourceText.value = data.selectedText;
        await chrome.storage.session.remove("selectedText");
    }
}

document.addEventListener("DOMContentLoaded", loadSelectedText);

// Also handle new selections while the panel is already open.
chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "session" && changes.selectedText?.newValue) {
        sourceText.value = changes.selectedText.newValue;
        chrome.storage.session.remove("selectedText");
    }
});

// Translate button.
translateBtn.addEventListener("click", async () => {
    const text = sourceText.value.trim();

    if (!text) {
        status.textContent = "Please enter some text.";
        return;
    }

    // Ask for credentials only once per panel session.
    if (!credentials) {
        const username = prompt("Enter username");
        const password = prompt("Enter password");

        if (!username || !password) {
            status.textContent = "Credentials are required.";
            return;
        }

        credentials = btoa(`${username}:${password}`);
    }

    translateBtn.disabled = true;
    status.textContent = "Translating...";
    result.textContent = "";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Basic ${credentials}`
            },
            body: JSON.stringify({ text })
        });

        const data = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                credentials = null;
                throw new Error("Invalid credentials. Please try again.");
            }

            throw new Error(data.error || `HTTP error: ${response.status}`);
        }

        result.textContent = data.translatedText;
        status.textContent = "Translation completed.";

    } catch (error) {
        status.textContent = error.message;
        console.error("Translation error:", error);

    } finally {
        translateBtn.disabled = false;
    }
});


speakBtn.addEventListener("click", () => {
    const text = result.textContent.trim();

    if (!text) {
        status.textContent = "No translation to read.";
        return;
    }

    chrome.tts.getVoices((voices) => {
        const arabicVoices = voices.filter(voice =>
            voice.lang &&
            voice.lang.toLowerCase().startsWith("ar")
        );

        if (arabicVoices.length === 0) {
            status.textContent =
                "No Arabic voice is available. Install an Arabic speech voice in Windows.";
            return;
        }

        // Prefer a Saudi Arabic voice if available.
        const selectedVoice =
            arabicVoices.find(voice =>
                voice.lang.toLowerCase() === "ar-sa"
            ) || arabicVoices[0];

        chrome.tts.stop();

        chrome.tts.speak(text, {
            voiceName: selectedVoice.voiceName,
            lang: selectedVoice.lang,
            rate: 0.85,
            pitch: 1.0,
            onEvent: (event) => {
                if (event.type === "end") {
                    status.textContent = "Finished reading.";
                }

                if (event.type === "error") {
                    status.textContent =
                        "Speech error: " + (event.errorMessage || "Unknown error");
                }
            }
        });
    });
});
