
const jsonInput = document.getElementById("json-input");
const jsonOutput = document.getElementById("json-output");

const formatBtn = document.getElementById("format-btn");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");
const minifyBtn = document.getElementById("minify-btn");
const downloadBtn = document.getElementById("download-btn");

function updateOutput(content, hasContent = true) {
    jsonOutput.textContent = content;
    jsonOutput.classList.toggle("has-content", hasContent);
}

// Parse JSON while preserving original number values
function parseJSON(input) {
    return JSON.parse(input, function (key, value, context) {
        if (typeof value === "number") {
            if (!context || !context.source || typeof JSON.rawJSON !== "function") {
                throw new Error("Your browser does not support lossless JSON formatting.");
            }

            return JSON.rawJSON(context.source);
        }

        return value;
    });
}

// Convert parsed JSON back into formatted JSON text
function stringifyJSON(data, spacing) {
    return JSON.stringify(data, null, spacing);
}

// Format JSON
formatBtn.addEventListener("click", function () {
    const input = jsonInput.value.trim();

    if (input === "") {
        updateOutput("Please enter JSON data.");
        return;
    }

    try {
        const parsedData = parseJSON(input);
        const formattedData = stringifyJSON(parsedData, 4);

        updateOutput(formattedData);
    } catch (error) {
        updateOutput("Invalid JSON: " + error.message);
    }
});

// Clear input and output
clearBtn.addEventListener("click", function () {
    jsonInput.value = "";
    updateOutput("Your formatted JSON will appear here...", false);
    jsonInput.focus();
});

// Copy formatted JSON
copyBtn.addEventListener("click", async function () {
    const output = jsonOutput.textContent;

    if (
        !output ||
        output === "Your formatted JSON will appear here..." ||
        output.startsWith("Invalid JSON:") ||
        output === "Please enter JSON data."
    ) {
        return;
    }

    try {
        await navigator.clipboard.writeText(output);

        copyBtn.innerHTML = '<i data-lucide="check"></i>';
        copyBtn.title = "Copied!";
        lucide.createIcons();

    } catch (error) {
        copyBtn.title = "Copy failed!";
    }

    setTimeout(function () {
        copyBtn.innerHTML = '<i data-lucide="copy"></i>';
        copyBtn.title = "Copy output";
        lucide.createIcons();
    }, 1500);
});

// Minify JSON
minifyBtn.addEventListener("click", function () {
    const input = jsonInput.value.trim();

    if (input === "") {
        updateOutput("Please enter JSON data.");
        return;
    }

    try {
        const parsedData = parseJSON(input);
        const minifiedData = stringifyJSON(parsedData);

        updateOutput(minifiedData);
    } catch (error) {
        updateOutput("Invalid JSON: " + error.message);
    }
});

// Download JSON
downloadBtn.addEventListener("click", function () {
    const output = jsonOutput.textContent;

    if (
        !output ||
        output === "Your formatted JSON will appear here..." ||
        output === "Please enter JSON data." ||
        output.startsWith("Invalid JSON:")
    ) {
        return;
    }

    const blob = new Blob([output], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "formatted-data.json";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
});