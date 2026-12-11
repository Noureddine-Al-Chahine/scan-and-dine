let form = document.getElementById("applicationForm");
let feedbackModal = document.getElementById("feedbackModal");
let closeFeedbackModalBtn = document.getElementById("closeFeedbackModal");
let feedbackKey = "scanAndDineFeedback";

function showFeedbackModal(kicker, title, message) {
    document.getElementById("modalFeedbackKicker").textContent = kicker;
    document.getElementById("modalFeedbackTitle").textContent = title;
    document.getElementById("modalFeedbackText").textContent = message;

    feedbackModal.classList.add("open");
    feedbackModal.setAttribute("aria-hidden", "false");
}

function closeFeedbackModal() {
    feedbackModal.classList.remove("open");
    feedbackModal.setAttribute("aria-hidden", "true");
}

closeFeedbackModalBtn.addEventListener("click", closeFeedbackModal);

feedbackModal.addEventListener("click", function (event) {
    if (event.target === feedbackModal) {
        closeFeedbackModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeFeedbackModal();
    }
});

function loadFeedback() {
    try {
        const raw = localStorage.getItem(feedbackKey);
        if (raw === null) return [];
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) return [];
        return data;
    } catch (error) {
        console.error("Unable to restore feedback:", error);
        return [];
    }
}

function saveFeedback(list) {
  try {
        localStorage.setItem(feedbackKey, JSON.stringify(list));
        return true;
    } catch (error) {
        console.error("Unable to save feedback:", error);
        return false;
    }
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let nameInput = document.getElementById("name");
    let emailInput = document.getElementById("email");
    let topicSelect = document.getElementById("topic");
    let messageInput = document.getElementById("message");
    let termsCheckbox = document.getElementById("terms");

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let message = messageInput.value.trim();

    if (name === "" || email === "") {
        showFeedbackModal("MISSING DETAILS", "Check Your Form", "Please enter your name and email address.");
        return;
    }

    if (!termsCheckbox.checked) {
        showFeedbackModal("TERMS REQUIRED", "Almost Done", "Please agree to the terms and conditions first.");
        return;
    }

    let entry = {
        name: name,
        email: email,
        topic: topicSelect.value,
        message: message,
    };

    let allFeedback = loadFeedback();
    allFeedback.push(entry);
    saveFeedback(allFeedback);

    form.reset();
    showFeedbackModal("SAVED", "Thank You!", "Your feedback has been saved successfully.");
});

function updateOpenStatus() {
    let badge = document.getElementById("openStatusBadge");
    if (!badge) {
        return;
    }

    let now = new Date();
    let day = now.getDay();
    let currentMinutes = now.getHours() * 60 + now.getMinutes();

    let openMinutes = 10 * 60;
    let closeMinutes = 22 * 60;

    if (day === 0) {
        openMinutes = 12 * 60;
        closeMinutes = 22 * 60;
    } else if (day === 5 || day === 6) {
        openMinutes = 10 * 60;
        closeMinutes = 23 * 60 + 30;
    }

    badge.classList.remove("status-open", "status-closed");

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
        badge.textContent = "Open Now";
        badge.classList.add("status-open");
    } else {
        badge.textContent = "Closed Today";
        badge.classList.add("status-closed");
    }
}

updateOpenStatus();