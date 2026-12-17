
// DOM Elements
const base64Input = document.getElementById("base64-input");
const base64Output = document.getElementById("base64-output");

const encodeBtn = document.getElementById("encode-btn");
const decodeBtn = document.getElementById("decode-btn");
const copyBase64Btn = document.getElementById("copy-base64-btn");
const clearBase64Btn = document.getElementById("clear-base64-btn");

const outputPlaceholder = "Your converted result will appear here...";
let hasSuccessfulOutput = false;

// Update Output
function updateBase64Output(content, hasContent = true, isSuccessful = true) {
    base64Output.textContent = content;
    base64Output.classList.toggle("has-content", hasContent);
    hasSuccessfulOutput = isSuccessful;
}


// Encode Text
function encodeBase64(text) {
    const bytes = new TextEncoder().encode(text);

    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary);
}


// Decode Base64

function decodeBase64(encodedText) {

    // Remove permitted whitespace
    const cleanedText = encodedText.replace(/\s/g, "");

    // Validate Base64 format
    const base64Pattern = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

    if (!base64Pattern.test(cleanedText)) {
        throw new Error("Invalid Base64 format");
    }

    // Decode Base64
    const binary = atob(cleanedText);

    const bytes = Uint8Array.from(
        binary,
        char => char.charCodeAt(0)
    );

    // Convert UTF-8 bytes into readable text
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}


// Encode Button
encodeBtn.addEventListener("click", function () {

    const inputText = base64Input.value;

    if (inputText.length === 0) {
        alert("Please enter some text first.");
        return;
    }

    try {
        const encodedResult = encodeBase64(inputText);
        updateBase64Output(encodedResult);

    } catch (error) {
        updateBase64Output("Unable to encode the input.", true, false);
    }

});


// Decode Button
decodeBtn.addEventListener("click", function () {

    const inputText = base64Input.value.trim();

    if (inputText === "") {
        alert("Please enter Base64 data first.");
        return;
    }

    try {
        const decodedResult = decodeBase64(inputText);
        updateBase64Output(decodedResult);

    } catch (error) {
        updateBase64Output("Invalid Base64 input or unsupported text encoding.", true, false);
    }

});


// Copy Output
copyBase64Btn.addEventListener("click", async function () {

    const outputText = base64Output.textContent;

    if (!hasSuccessfulOutput) {
        alert("Please convert some text first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText);

        copyBase64Btn.innerHTML = '<i data-lucide="check"></i>';
        lucide.createIcons();

        setTimeout(function () {
            copyBase64Btn.innerHTML = '<i data-lucide="copy"></i>';
            lucide.createIcons();
        }, 1500);

    } catch (error) {
        alert("Unable to copy output. Please try again.");
    }

});


// Clear All
clearBase64Btn.addEventListener("click", function () {
    base64Input.value = "";
    updateBase64Output(outputPlaceholder, false, false);
    base64Input.focus();
});