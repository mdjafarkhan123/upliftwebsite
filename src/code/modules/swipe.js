/**
 * swipe.js
 * Phone sliders built on native scroll-snap (Reviews, Pricing): the cards swipe
 * without this module; it only moves the dots to the card in view. Safe on pages without
 * a [data-swipe] block, and idle where the track does not scroll (wider screens). The
 * dots follow the cards' visual order, which CSS may change (Pricing puts Growth first).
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
            const lefts = items.map((item) => item.getBoundingClientRect().left).sort((a, b) => a - b);
            let current = lefts.length - 1;
            if (!atEnd) {
                const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).scrollPaddingLeft || 0);
                let best = Infinity;
                lefts.forEach((itemLeft, i) => {
                    const distance = Math.abs(itemLeft - left);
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
