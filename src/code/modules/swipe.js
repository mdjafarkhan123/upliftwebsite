/**
 * swipe.js
 * Phone sliders built on native scroll-snap (Reviews, and later Pricing): the cards swipe
 * without this module; it only moves the dots to the card in view. Safe on pages without
 * a [data-swipe] block, and idle where the track does not scroll (wider screens).
 */
export function init() {
    document.querySelectorAll("[data-swipe]").forEach((block) => {
        const track = block.querySelector("[data-swipe-track]");
        const dots = [...block.querySelectorAll("[data-swipe-dot]")];
        const items = track ? [...track.querySelectorAll(":scope > ul > li, :scope > li")] : [];
        if (!track || !dots.length || items.length !== dots.length) return;

        let frame = 0;
        const update = () => {
            frame = 0;
            // The card whose left edge is nearest the track's left edge is the current one;
            // at the very end, the last card.
            const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
            let current = items.length - 1;
            if (!atEnd) {
                const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).scrollPaddingLeft || 0);
                let best = Infinity;
                items.forEach((item, i) => {
                    const distance = Math.abs(item.getBoundingClientRect().left - left);
                    if (distance < best) {
                        best = distance;
                        current = i;
                    }
                });
            }
            dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
        };
        track.addEventListener(
            "scroll",
            () => {
                if (!frame) frame = requestAnimationFrame(update);
            },
            { passive: true },
        );
    });
}
