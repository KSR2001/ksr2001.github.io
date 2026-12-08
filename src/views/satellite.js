export function globe(tx) {
  const description = tx(
    'Illustration der Erde mit einem Satelliten auf einer geneigten Umlaufbahn.',
    'Illustration of Earth with a satellite in an inclined orbit.',
  );
  return `<div class="hero-visual">
    <div class="visualtop"><b>KS / RESEARCH PORTFOLIO</b></div>
    <orbit-scene role="img" aria-label="${description}">
      <img class="orbit-poster" src="/assets/globe/orbit-poster.webp" width="500" height="450" alt="" loading="lazy" decoding="async" aria-hidden="true">
      <canvas class="orbit-canvas" width="500" height="450" aria-hidden="true"></canvas>
      <svg viewBox="0 0 500 450" aria-hidden="true">
        <g fill="none" stroke="var(--line)">
          <circle cx="250" cy="225" r="189" stroke-dasharray="1 7" opacity=".52"/>
          <path d="M250 22v23m0 360v23M24 225h22m408 0h22" opacity=".68"/>
          <path d="M81 46h37l28 28M317 60h-19l-15 18M163 398v-19l24-27M355 407h-32l-21-26"/>
        </g>
        <g fill="var(--cyan)" font-family="var(--font-mono)" font-size="13">
          <text x="19" y="43">AI / ML</text>
          <text x="480" y="55" text-anchor="end">IT/OT Cybersecurity</text>
          <text x="18" y="408">GEO/ GIS/ AEROSPACE</text>
          <text x="466" y="416" text-anchor="end">DIGITAL TWINS</text>
        </g>
      </svg>
    </orbit-scene>
    <div class="visualbottom"><span class="orbit-credit">NASA Earth Observatory</span><span aria-hidden="true">●</span></div>
  </div>`;
}
