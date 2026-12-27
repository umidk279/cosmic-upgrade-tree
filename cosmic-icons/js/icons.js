// Script-generated line icons (24x24, same stroke style as the rest of the UI).
(function () {
    const n = v => Math.round(v * 100) / 100;
    const polar = (cx, cy, r, deg) => {
        const a = deg * Math.PI / 180;
        return [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))];
    };

    // Four-point star with concave sides
    function star(cx, cy, r) {
        const waist = r * 0.22;
        const tip = a => polar(cx, cy, r, a).join(' ');
        const mid = a => polar(cx, cy, waist, a).join(' ');
        return `M${tip(-90)}Q${mid(-45)} ${tip(0)}Q${mid(45)} ${tip(90)}` +
               `Q${mid(135)} ${tip(180)}Q${mid(225)} ${tip(270)}Z`;
    }

    // Clockwise arc with an arrowhead on its end
    function arrowArc(cx, cy, r, from, to) {
        const start = polar(cx, cy, r, from);
        const end = polar(cx, cy, r, to);
        const heading = to + 90; // direction of travel at the end point
        const [ax, ay] = polar(end[0], end[1], 4.2, heading + 140);
        const [bx, by] = polar(end[0], end[1], 4.2, heading - 140);
        const large = to - from > 180 ? 1 : 0;
        return `M${start}A${r} ${r} 0 ${large} 1 ${end}M${ax} ${ay}L${end}L${bx} ${by}`;
    }

    const paths = {
        // one big star, a small companion and an orbit trail
        sparkle: star(14, 9.5, 7.5) + star(5.5, 17.5, 3.5) + 'M4 11Q4.5 6 9 3.5M11 21Q17 20.5 20 16',
        respec: arrowArc(12, 12, 8, 190, 330) + arrowArc(12, 12, 8, 10, 150),
    };

    window.iconSVG = name =>
        `<svg class="ui-icon" data-icon="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
        `stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

    // Puts an icon + text in an element; later calls only change the text.
    window.setIconLabel = (el, name, text) => {
        if (!el) return;
        let label = el.querySelector(':scope > .icon-label');
        if (!label) {
            el.innerHTML = iconSVG(name) + ' <span class="icon-label"></span>';
            label = el.querySelector(':scope > .icon-label');
        }
        if (label.textContent !== text) label.textContent = text;
    };
})();
