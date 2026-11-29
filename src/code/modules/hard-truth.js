/**
 * Hard truth: folds the letter's three steps behind a button, and lights the step rail.
 * Without JavaScript the steps and the closing lines show open. The fold changes the
 * section's height, so interaction.js loads this early. Safe when the section is absent.
 *
 * - Folded: Step 1 peeks under a fade; the closing lines wait (CSS, .is-folded).
 * - Open: the steps grow to full height (CSS transition, none with reduced motion),
 *   focus moves to Step 1, and the button goes.
 * - Desktop (1200px+): the rail beside the letter lights each step the page has reached.
 */
const DESKTOP = "(min-width: 1200px)";
// A step counts as reached once its top passes this share of the window height.
const REACHED_AT = 0.6;

function initRail(section) {
    const railSteps = [
        ...section.querySelectorAll("[data-hard-truth-rail] li"),
    ];
    const steps = [...section.querySelectorAll("[data-hard-truth-step]")];
    if (!railSteps.length || railSteps.length !== steps.length) return;
    const desktop = window.matchMedia(DESKTOP);
    let queued = false;

    const update = () => {
        queued = false;
        if (!desktop.matches) return;
        const line = window.innerHeight * REACHED_AT;
        steps.forEach((step, i) => {
            const reached = step.getBoundingClientRect().top < line;
            railSteps[i].classList.toggle("is-reached", reached);
        });
    };
    const queue = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    update();
}

export function init() {
    const section = document.querySelector(".hard-truth");
    const fold = section?.querySelector("[data-hard-truth]");
    const peek = fold?.querySelector("[data-hard-truth-peek]");
    const button = fold?.querySelector("[data-hard-truth-open]");
    if (!peek || !button) return;

    section.classList.add("is-folded");
    button.hidden = false;

    button.addEventListener("click", () => {
        // Grow from the folded height to the full height, then let it size itself.
        const from = peek.offsetHeight;
        section.classList.remove("is-folded");
        section.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        button.hidden = true;

        const done = () => {
            peek.style.removeProperty("max-height");
            peek.style.removeProperty("overflow");
        };
        const to = peek.scrollHeight;
        if (
            parseFloat(getComputedStyle(peek).transitionDuration) > 0 &&
            to > from
        ) {
            peek.style.overflow = "hidden";
            peek.style.maxHeight = `${from}px`;
            void peek.offsetHeight; // Apply the start height before the transition.
            peek.style.maxHeight = `${to}px`;
            // The fade's own transition also ends here; wait for the height.
            const onEnd = (event) => {
                if (
                    event.target !== peek ||
                    event.propertyName !== "max-height"
                )
                    return;
                peek.removeEventListener("transitionend", onEnd);
                done();
            };
            peek.addEventListener("transitionend", onEnd);
            setTimeout(done, 1000);
        } else {
            done();
        }

        const title = peek.querySelector("h3");
        if (title) {
            title.setAttribute("tabindex", "-1");
            title.focus({ preventScroll: true });
        }
        initRail(section);
    });
}
