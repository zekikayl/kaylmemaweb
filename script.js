function submitQuiz() {
    let score = 0;
    const totalQuestions = 10;

    for (let i = 1; i <= totalQuestions; i++) {
        const selectedOption = document.querySelector(`input[name="q${i}"]:checked`);
        if (selectedOption) {
            if (i === 1 && selectedOption.value === "BSIT") score++;
            if (i === 2 && selectedOption.value === "NEU") score++;
            if (i === 3 && selectedOption.value === "Social Media") score++;
            if (i === 4 && selectedOption.value === "Caloocan") score++;
            if (i === 5 && selectedOption.value === "Tech") score++;
            if (i === 6 && selectedOption.value === "Hands-on") score++;
            if (i === 7 && selectedOption.value === "Passion") score++;
            if (i === 8 && selectedOption.value === "AI") score++;
            if (i === 9 && selectedOption.value === "Learning") score++;
            if (i === 10 && selectedOption.value === "Quezon") score++;
        }
    }

    const result = document.getElementById("result");
    result.style.display = "block";
    document.getElementById("score").innerText = `${score} out of ${totalQuestions}`;
}

