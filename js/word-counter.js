
// DOM Elements
const wordInput = document.getElementById("word-input");

const wordCount = document.getElementById("word-count");
const characterCount = document.getElementById("character-count");
const characterNoSpaceCount = document.getElementById("character-no-space-count");
const sentenceCount = document.getElementById("sentence-count");
const paragraphCount = document.getElementById("paragraph-count");
const readingTime = document.getElementById("reading-time");

const clearWordBtn = document.getElementById("clear-word-btn");


// Main Counting Function
function updateWordStatistics() {

    const text = wordInput.value;

    // Word Count
    const words = text.trim() === ""
        ? []
        : text.trim().split(/\s+/);

    const totalWords = words.length;


    // Character Count
    const totalCharacters = text.length;


    // Characters Without Spaces
    const totalCharactersNoSpaces = text.replace(/\s/g, "").length;


    // Sentence Count
    const sentences = text.match(/[.!?]+(?=\s|$)/g);
    const totalSentences = sentences ? sentences.length : 0;


    // Paragraph Count
    const paragraphs = text
        .split(/\n\s*\n/)
        .filter(paragraph => paragraph.trim() !== "");

    const totalParagraphs = paragraphs.length;


    // Reading Time
    const minutes = totalWords / 200;
    const estimatedMinutes = totalWords === 0
        ? 0
        : Math.max(1, Math.ceil(minutes));


    // Display Results
    wordCount.textContent = totalWords;
    characterCount.textContent = totalCharacters;
    characterNoSpaceCount.textContent = totalCharactersNoSpaces;
    sentenceCount.textContent = totalSentences;
    paragraphCount.textContent = totalParagraphs;
    readingTime.textContent = estimatedMinutes + " min";
}


// Live Update
wordInput.addEventListener("input", updateWordStatistics);


// Clear All
clearWordBtn.addEventListener("click", function () {

    wordInput.value = "";

    updateWordStatistics();

    wordInput.focus();

});
