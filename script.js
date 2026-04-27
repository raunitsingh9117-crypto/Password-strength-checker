function checkStrength() {
    let password = document.getElementById("password").value;
    let strength = document.getElementById("strength");
    let message = document.getElementById("message");

    let score = 0;

    // Rules
    let lengthCheck = password.length >= 8;
    let upperCheck = /[A-Z]/.test(password);
    let lowerCheck = /[a-z]/.test(password);
    let numberCheck = /[0-9]/.test(password);
    let specialCheck = /[^A-Za-z0-9]/.test(password);

    updateRule("length", lengthCheck);
    updateRule("upper", upperCheck);
    updateRule("lower", lowerCheck);
    updateRule("number", numberCheck);
    updateRule("special", specialCheck);

    if (lengthCheck) score++;
    if (upperCheck) score++;
    if (lowerCheck) score++;
    if (numberCheck) score++;
    if (specialCheck) score++;

    // Strength logic
    if (score <= 2) {
        strength.style.width = "30%";
        strength.style.background = "red";
        message.innerHTML = "Weak Password ❌";
    } else if (score <= 4) {
        strength.style.width = "70%";
        strength.style.background = "orange";
        message.innerHTML = "Medium Password ⚠️";
    } else {
        strength.style.width = "100%";
        strength.style.background = "green";
        message.innerHTML = "Strong Password ✅";
    }
}

function updateRule(id, valid) {
    let rule = document.getElementById(id);
    rule.innerHTML = valid ? "✅ " + rule.innerText.slice(2) : "❌ " + rule.innerText.slice(2);
}
