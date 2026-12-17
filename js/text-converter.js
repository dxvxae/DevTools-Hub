const textInput = document.getElementById("text-input");
const textOutput = document.getElementById("text-output");

const conversionButtons = document.querySelectorAll(".conversion-btn");
const uppercaseBtn = document.querySelector('[data-conversion="uppercase"]');
const lowercaseBtn = document.querySelector('[data-conversion="lowercase"]');
const titleBtn = document.querySelector('[data-conversion="title"]');
const sentenceBtn = document.querySelector('[data-conversion="sentence"]');
const reverseBtn = document.querySelector('[data-conversion="reverse"]');
const copyTextBtn = document.getElementById("copy-text-btn");
const clearTextBtn = document.getElementById("clear-text-btn");

uppercaseBtn.addEventListener("click", function () {
    const inputText = textInput.value;

    if (inputText.trim() === "") {
        alert("Please enter some text first.");
        return;
    }

    const convertedText = inputText.toUpperCase();

    updateTextOutput(convertedText);
});


lowercaseBtn.addEventListener("click", function () {
    const inputText = textInput.value;

    if (inputText.trim() === "") {
        alert("Please enter some text first.");
        return;
    }

    const convertedText = inputText.toLowerCase();

    updateTextOutput(convertedText);
});

titleBtn.addEventListener("click", function () {
    const inputText = textInput.value;

    if (inputText.trim() === "") {
        alert("Please enter some text first.");
        return;
    }

    const convertedText = inputText
        .split(/(\s+)/)
        .map(function (word) {
            if (word.trim() === "") {
                return word;
            }

            return word.charAt(0).toUpperCase() +
                   word.slice(1).toLowerCase();
        })
        .join("");

    updateTextOutput(convertedText);
});


sentenceBtn.addEventListener("click", function () {
    const inputText = textInput.value;

    if (inputText.trim() === "") {
        alert("Please enter some text first.");
        return;
    }

    const convertedText = inputText
        .toLowerCase()
        .replace(/(^\s*\S|[.!?]\s*\S)/g, function (match) {
            return match.toUpperCase();
        });

    updateTextOutput(convertedText);
});

reverseBtn.addEventListener("click", function () {
    const inputText = textInput.value;

    if (inputText.trim() === "") {
        alert("Please enter some text first.");
        return;
    }

    const convertedText = [...inputText]
        .reverse()
        .join("");

    updateTextOutput(convertedText);
});

copyTextBtn.addEventListener("click", async function () {
    const convertedText = textOutput.textContent;

    if (
        convertedText === "" ||
        convertedText === "Your converted text will appear here..."
    ) {
        alert("Please convert some text first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(convertedText);

        copyTextBtn.innerHTML = '<i data-lucide="check"></i>';
        lucide.createIcons();

        setTimeout(function () {
            copyTextBtn.innerHTML = '<i data-lucide="copy"></i>';
            lucide.createIcons();
        }, 1500);

    } catch (error) {
        alert("Unable to copy text. Please try again.");
    }
});

clearTextBtn.addEventListener("click", function () {
    textInput.value = "";
    updateTextOutput("Your converted text will appear here...", false);
    textInput.focus();
});

function updateTextOutput(content, hasContent = true) {
    textOutput.textContent = content;
    textOutput.classList.toggle("has-content", hasContent);
}

