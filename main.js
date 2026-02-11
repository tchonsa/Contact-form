const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    /* =====================
       TEXT / EMAIL / TEXTAREA
       ===================== */
    const textFields = form.querySelectorAll(
        "input[type='text'], input[type='email'], textarea"
    );

    textFields.forEach(field => {
        const error = field.parentElement.querySelector(".erreur");

        // Required check
        if (field.hasAttribute("required") && !field.value.trim()) {
            field.classList.add("error-border");
            error.textContent = "This field is required";
            error.style.display = "block";
            isValid = false;
            return;
        }

        // Email format check
        if (field.type === "email") {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(field.value.trim())) {
                field.classList.add("error-border");
                error.textContent = "Please enter a valid email address";
                error.style.display = "block";
                isValid = false;
                return;
            }
        }

        // Field is valid
        field.classList.remove("error-border");
        error.style.display = "none";
    });

    /* =====================
       RADIO GROUP
       ===================== */
    const radios = form.querySelectorAll("input[type='radio']");
    const radioError = document.querySelector(".query-type .erreur");
    const radioChecked = [...radios].some(radio => radio.checked);

    if (!radioChecked) {
        radioError.style.display = "block";
        isValid = false;
    } else {
        radioError.style.display = "none";
    }

    /* =====================
       CHECKBOX
       ===================== */
    const consent = document.getElementById("consent");
    const consentError = consent.closest(".consent").querySelector(".erreur");

    if (!consent.checked) {
        consentError.style.display = "block";
        isValid = false;
    } else {
        consentError.style.display = "none";
    }

    /* =====================
       FINAL SUBMIT
       ===================== */
    if (isValid) {
        const popup = document.getElementById("successPopup");
        popup.style.display = "flex";

        // Optional: reset the form
        form.reset();

        setTimeout(() => {
            popup.style.display = "none";
        }, 4000);

    }
});
