const passwordLength = document.getElementById("password-length");
const lengthValue = document.getElementById("length-value");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generateBtn = document.getElementById("generate-btn");
const generatedPassword = document.getElementById("generated-password");
const copyPasswordBtn = document.getElementById("copy-password-btn");
const strengthValue = document.getElementById("strength-value");
const strengthIndicator = document.getElementById("strength-indicator");

passwordLength.addEventListener("input", function () {
    lengthValue.textContent = passwordLength.value;
});

function getSelectedCharacters() {
    let characters = "";

    if (uppercase.checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (lowercase.checked) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (numbers.checked) {
        characters += "0123456789";
    }

    if (symbols.checked) {
        characters += "!@#$%^&*()-_=+[]{};:,.?";
    }

    return characters;
}

generateBtn.addEventListener("click", function () {
    const characterPool = getSelectedCharacters();

    if (characterPool === "") {
        alert("Please select at least one character option.");
        generatedPassword.value = "";
        strengthValue.textContent = "Not Generated";
        strengthIndicator.style.width = "0%"; 
        strengthIndicator.style.backgroundColor = "transparent";
        return;
    }

    generatedPassword.value = generatePassword();
    calculatePasswordStrength(generatedPassword.value, characterPool);
});

function secureRandomIndex(max) {
    const randomValues = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    do {
        crypto.getRandomValues(randomValues);
    } while (randomValues[0] >= limit);

    return randomValues[0] % max;
}

function getSelectedCharacterSets() {
    const sets = [];

    if (uppercase.checked) {
        sets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }

    if (lowercase.checked) {
        sets.push("abcdefghijklmnopqrstuvwxyz");
    }

    if (numbers.checked) {
        sets.push("0123456789");
    }

    if (symbols.checked) {
        sets.push("!@#$%^&*()-_=+[]{};:,.?");
    }

    return sets;
}

function generatePassword() {
    const length = Number(passwordLength.value);
    const selectedSets = getSelectedCharacterSets();

    let password = "";

    // Select at least one character from each selected group
    selectedSets.forEach(function (set) {
        password += set[secureRandomIndex(set.length)];
    });

    // Combine all selected groups
    const characterPool = selectedSets.join("");

    // Fill the remaining password length
    while (password.length < length) {
        password += characterPool[secureRandomIndex(characterPool.length)];
    }

    // Shuffle the characters
    return secureShuffle(password);
}

function secureShuffle(password) {
    const characters = password.split("");

    for (let i = characters.length - 1; i > 0; i--) {
        const j = secureRandomIndex(i + 1);

        [characters[i], characters[j]] = [characters[j], characters[i]];
    }

    return characters.join("");
}

copyPasswordBtn.addEventListener("click", async function () {
    const password = generatedPassword.value;

    if (password === "") {
        alert("Please generate a password first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(password);

        copyPasswordBtn.innerHTML = '<i data-lucide="check"></i>';
        lucide.createIcons();

        setTimeout(function () {
            copyPasswordBtn.innerHTML = '<i data-lucide="copy"></i>';
            lucide.createIcons();
        }, 1500);

    } catch (error) {
        alert("Unable to copy password. Please try again.");
    }
});

function calculatePasswordStrength(password, characterPool) {
    const entropy = password.length * Math.log2(characterPool.length);

    let strength = "";
    let percentage = 0;
    let color = "";

    if (entropy < 40) {
        strength = "Weak";
        percentage = 25;
        color = "#EF4444";
    } else if (entropy < 60) {
        strength = "Medium";
        percentage = 50;
        color = "#F97316";
    } else if (entropy < 80) {
        strength = "Strong";
        percentage = 75;
        color = "#EAB308";
    } else {
        strength = "Very Strong";
        percentage = 100;
        color = "#22C55E";
    }

    strengthValue.textContent = strength;
    strengthIndicator.style.width = percentage + "%";
    strengthIndicator.style.backgroundColor = color;
}