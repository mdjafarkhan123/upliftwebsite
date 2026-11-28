/**
 * pricing.js
 * Shows the Monthly/Yearly switch and swaps the plan prices: the chosen period's price
 * and note show (CSS reads `.is-yearly` on the section). Without this module the switch
 * stays hidden and the monthly prices show, each with its yearly price under it. Safe on
 * pages without a [data-billing] section.
 */
export function init() {
    const section = document.querySelector("[data-billing]");
    const group = section?.querySelector("[data-billing-switch]");
    if (!group) return;
    const options = [...group.querySelectorAll("[data-billing-option]")];

    const choose = (period) => {
        section.classList.toggle("is-yearly", period === "yearly");
        options.forEach((option) =>
            option.setAttribute("aria-pressed", String(option.dataset.billingOption === period)),
        );
    };
    options.forEach((option) =>
        option.addEventListener("click", () => choose(option.dataset.billingOption)),
    );
    choose("monthly");
    group.hidden = false;
}
