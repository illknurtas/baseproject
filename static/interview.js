document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".mode-card");
    const goStep2 = document.getElementById("goStep2");
    const modeFocus = document.getElementById("modeFocus");

    const focusText = {
        hr: "This interview will focus on HR / behavioral questions.",
        technical: "This interview will focus on your technical abilities."
    };

    let selected = "technical"; // default

    function applySelected(type) {
        selected = type;

        // Highlight selected card
        cards.forEach(btn => {
            btn.classList.toggle("selected", btn.dataset.type === type);
        });

        // Build correct URL for Start button
        if (goStep2) {
            const base = goStep2.dataset.base; // get Flask URL
            goStep2.href = `${base}&type=${type}`; // add selected type
        }

        // Update focus text
        if (modeFocus) {
            modeFocus.textContent = focusText[type] || "";
        }
    }

    // Click = change selection
    cards.forEach(btn => {
        btn.addEventListener("click", () => applySelected(btn.dataset.type));
    });

    // Initialize default selection
    if (cards.length) applySelected(selected);

    // CV file name preview (STEP 2)
    const cvInput = document.getElementById("cv");
    const cvName = document.getElementById("cvName");

    if (cvInput && cvName) {
        cvInput.addEventListener("change", () => {
            cvName.textContent = cvInput.files.length ? cvInput.files[0].name : "";
        });
    }
});
