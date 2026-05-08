document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

function createPopup(id) {
    let popupNode = document.querySelector(id);

    if (!popupNode) {
        console.error(`createPopup: No element found for "${id}"`);
        return () => { };
    }

    let overlay = popupNode.querySelector(".overlay");
    let closeBtn = popupNode.querySelector(".close-btn");

    function openPopup() {
        popupNode.classList.add("active");
        document.body.style.overflow = "hidden";
    }
    function closePopup() {
        popupNode.classList.remove("active");
        document.body.style.overflow = "";
    }

    overlay?.addEventListener("click", closePopup);
    closeBtn?.addEventListener("click", closePopup);

    return openPopup;
}

let popup = createPopup("#popup");
document.querySelector(".open-popup")?.addEventListener("click", popup);

let popup2 = createPopup("#popup2");
document.querySelector(".open-popup2")?.addEventListener("click", popup2);

let popup3 = createPopup("#popup3");
document.querySelector(".open-popup3")?.addEventListener("click", popup3);

// emailjs email sender
function sendFeedback() {
    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const feedbackInput = document.querySelector("#feedback");
    const submitBtn = document.querySelector("#submit");

    const templateParams = {
        name: nameInput.value,
        email: emailInput.value,
        feedback: feedbackInput.value,
    };

    emailjs
        .send("service_p3zicnw", "template_el4hjyf", templateParams)
        .then(() => {
            alert("Feedback sent!");

            nameInput.value = "";
            emailInput.value = "";
            feedbackInput.value = "";

            submitBtn.disabled = true;
            submitBtn.textContent = "SUBMITTED ✓";
        })
        .catch(() => alert("Feedback was not sent."));
}