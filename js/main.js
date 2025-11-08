const navLinks = document.querySelectorAll(".nav-link");
const currentPage = document.body.dataset.page;

navLinks.forEach(link => {
    const targetPage = link.dataset.page;
    if (targetPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

const backToTop = document.querySelector(".back-to-top");
backToTop?.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const confirmForms = document.querySelectorAll("form[data-confirm]");
confirmForms.forEach(form => {
    form.addEventListener("submit", event => {
        const message = form.dataset.confirm || "Are you sure you want to submit?";
        if (!window.confirm(message)) {
            event.preventDefault();
        }
    });
});

const humanCheckForms = document.querySelectorAll("form[data-human-check]");
humanCheckForms.forEach(form => {
    const expected = Number(form.dataset.humanCheck);
    const targetId = form.dataset.humanTarget;
    if (!targetId) {
        return;
    }
    const input = form.querySelector(`#${targetId}`);
    if (!input) {
        return;
    }
    const errorEl = form.querySelector(".form-error");
    const clearError = () => {
        errorEl?.setAttribute("hidden", "");
        input.removeAttribute("aria-invalid");
    };

    input.addEventListener("input", clearError);

    form.addEventListener("submit", event => {
        if (Number(input.value) !== expected) {
            event.preventDefault();
            errorEl?.removeAttribute("hidden");
            input.setAttribute("aria-invalid", "true");
            input.focus();
            return;
        }
        clearError();
    });
});
