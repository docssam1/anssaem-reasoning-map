const wrap = (id, defs, art) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 170" role="img" aria-hidden="true"><defs>${defs}</defs>${art}</svg>`;

const covers = [
  // 0 · 1031: a little isometric tower of counting cubes
  wrap('mint', `
    <linearGradient id="m-top" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#d7fff0"/><stop offset="1" stop-color="#8cf0cf"/></linearGradient>
    <linearGradient id="m-left" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#63d9b4"/><stop offset="1" stop-color="#36b994"/></linearGradient>
    <linearGradient id="m-right" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#32bb96"/><stop offset="1" stop-color="#168e79"/></linearGradient>
    <linearGradient id="m-sun" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd56a"/></linearGradient>`, `
    <ellipse cx="111" cy="145" rx="76" ry="13" fill="#387b70" opacity=".13"/>
    <g transform="rotate(-7 110 90)" stroke="#266f68" stroke-width="2.4" stroke-linejoin="round">
      <!-- back cube -->
      <g transform="translate(54 42)"><path d="m31 2 30 16-30 17L1 18Z" fill="url(#m-top)"/><path d="M1 18 31 35v34L1 52Z" fill="url(#m-left)"/><path d="m31 35 30-17v34L31 69Z" fill="url(#m-right)"/><path d="m11 19 20-11 20 11-20 11Z" fill="#fff" opacity=".19" stroke="none"/></g>
      <!-- front left cube -->
      <g transform="translate(88 77)"><path d="m28 0 29 16-29 17L0 16Z" fill="url(#m-top)"/><path d="M0 16 28 33v34L0 50Z" fill="url(#m-left)"/><path d="m28 33 29-17v34L28 67Z" fill="url(#m-right)"/></g>
      <!-- front right cube -->
      <g transform="translate(143 45) scale(.93)"><path d="m27 0 29 16-29 17L0 16Z" fill="url(#m-top)"/><path d="M0 16 27 33v34L0 50Z" fill="url(#m-left)"/><path d="m27 33 29-17v34L27 67Z" fill="url(#m-right)"/></g>
      <!-- golden top cube -->
      <g transform="translate(111 17) scale(.92)" stroke="#a97931"><path d="m30 1 30 17-30 17L0 18Z" fill="url(#m-sun)"/><path d="M0 18 30 35v31L0 49Z" fill="#f3bd56"/><path d="m30 35 30-17v31L30 66Z" fill="#dfa13e"/></g>
      <!-- little happy face -->
      <g fill="#185d59" stroke="none"><ellipse cx="128" cy="76" rx="2.5" ry="3.1"/><ellipse cx="141" cy="75" rx="2.5" ry="3.1"/><path d="M128 85q6 8 13-1" fill="none" stroke="#185d59" stroke-width="2.5" stroke-linecap="round"/></g>
      <path d="m117 56 9-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    </g>
    <path d="m184 38 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff0aa"/>
    <circle cx="43" cy="103" r="4" fill="#ffcf70"/><circle cx="177" cy="112" r="3" fill="#8ce7c7"/>`),

  // 1 · Fields Classic: an origami envelope / little book
  wrap('field', `
    <linearGradient id="f-cover" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a9f1dc"/><stop offset="1" stop-color="#50cbb9"/></linearGradient>
    <linearGradient id="f-paper" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#fff9dc"/><stop offset="1" stop-color="#f3d9a5"/></linearGradient>
    <linearGradient id="f-shadow" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#36a99f"/><stop offset="1" stop-color="#177c82"/></linearGradient>
    <linearGradient id="f-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff1a2"/><stop offset="1" stop-color="#f1b944"/></linearGradient>`, `
    <ellipse cx="113" cy="144" rx="72" ry="12" fill="#526b87" opacity=".13"/>
    <g transform="rotate(7 111 87)" stroke="#246e76" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <!-- thick book pages -->
      <path d="m48 54 78-22 48 26-3 71-80 23-45-27Z" fill="url(#f-paper)"/>
      <path d="m48 54 44 26 0 72-46-27Z" fill="#fff4d4"/>
      <path d="m92 80 82-22-3 71-79 23Z" fill="#f6e7c4"/>
      <path d="m92 80 0 72 4-1V82Z" fill="#d2ae78" stroke="none"/>
      <!-- turquoise folded cover -->
      <path d="m42 48 52 29 84-23-54-31Z" fill="url(#f-cover)"/>
      <path d="M42 48v72l52 31V77Z" fill="url(#f-shadow)"/>
      <path d="m42 48 52 29 0 74-52-31Z" fill="url(#f-cover)"/>
      <path d="m42 48 52 29 84-23-54-31Z" fill="#a5f0d9"/>
      <!-- origami flap -->
      <path d="m42 48 52 48 84-42-54-31Z" fill="#71dbc8"/>
      <path d="m42 48 52 48 0-19Z" fill="#43b9ae"/>
      <path d="m94 96 84-42-84 23Z" fill="#8ce6d2"/>
      <!-- tiny folded corner + face -->
      <path d="m147 39 18 10-20 6Z" fill="url(#f-gold)" stroke="#987342"/>
      <g fill="#185d67" stroke="none"><ellipse cx="70" cy="89" rx="2.5" ry="3.2"/><ellipse cx="83" cy="96" rx="2.5" ry="3.2"/><path d="M70 98q6 7 12 3" fill="none" stroke="#185d67" stroke-width="2.4"/></g>
      <path d="m55 59 24 14" fill="none" stroke="#e4fff4" stroke-width="3.5" opacity=".85"/>
      <path d="m101 117 61-17" fill="none" stroke="#dfc590" stroke-width="2" opacity=".55"/>
    </g>
    <path d="m184 40 2 7 7 2-7 3-2 7-3-7-7-3 7-2z" fill="#fff2ac"/>
    <circle cx="42" cy="131" r="4" fill="#ffbd81"/>`),

  // 2 · 3% Olympiad: a proud gold medal with a bouncy ribbon
  wrap('olymp', `
    <linearGradient id="o-gold" x1=".15" y1="0" x2=".85" y2="1"><stop stop-color="#fff4a8"/><stop offset=".42" stop-color="#ffd456"/><stop offset="1" stop-color="#e99728"/></linearGradient>
    <linearGradient id="o-side" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e59a31"/><stop offset="1" stop-color="#b96c27"/></linearGradient>
    <linearGradient id="o-ribbon" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#afc8ff"/><stop offset="1" stop-color="#6588e7"/></linearGradient>
    <linearGradient id="o-ribbon2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e7f1ff"/><stop offset="1" stop-color="#9ab8ff"/></linearGradient>`, `
    <ellipse cx="110" cy="146" rx="58" ry="10" fill="#52648f" opacity=".14"/>
    <g stroke="#9c6429" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">
      <!-- fluttering tails -->
      <path d="m82 24 27 3-7 56-22 30-1-32-18 13 13-42Z" fill="url(#o-ribbon)"/>
      <path d="m111 27 27-11 25 45-9 24-18-23-7 25-19-42Z" fill="url(#o-ribbon2)"/>
      <path d="m79 34 19 2-4 29-18-4Z" fill="#8caafa" stroke="none"/>
      <path d="m121 29 14-6 16 27-14 8Z" fill="#d5e3ff" stroke="none"/>
      <!-- medal thickness -->
      <circle cx="108" cy="91" r="48" fill="url(#o-side)" stroke="#965d27" stroke-width="3"/>
      <circle cx="105" cy="85" r="43" fill="url(#o-gold)" stroke="#fff0a0" stroke-width="3"/>
      <circle cx="105" cy="85" r="34" fill="none" stroke="#d69231" stroke-width="2" opacity=".85"/>
      <path d="M78 70q11-20 33-19" fill="none" stroke="#fff9cf" stroke-width="5" opacity=".75"/>
      <!-- star -->
      <path d="m105 57 8 16 18 2-13 12 4 18-17-9-16 9 3-18-13-12 18-2z" fill="#fff1ab" stroke="#b8792d" stroke-width="2.4"/>
      <!-- sweet face -->
      <g fill="#704822" stroke="none"><ellipse cx="96" cy="86" rx="2.5" ry="3.4"/><ellipse cx="114" cy="86" rx="2.5" ry="3.4"/><path d="M97 96q8 8 16 0" fill="none" stroke="#704822" stroke-width="2.7"/></g>
      <path d="M82 97q5-5 10 0" fill="none" stroke="#ed9c67" stroke-width="3" opacity=".8"/>
      <path d="M118 97q5-5 10 0" fill="none" stroke="#ed9c67" stroke-width="3" opacity=".8"/>
    </g>
    <path d="m169 78 2 7 7 2-7 3-2 7-3-7-7-3 7-2z" fill="#fff4b8"/>
    <circle cx="54" cy="62" r="4" fill="#c3d6ff"/><circle cx="161" cy="119" r="3" fill="#a9c4ff"/>`),

  // 3 · SOMA: a playful dimensional tangram fox
  wrap('soma', `
    <linearGradient id="s-lilac" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e7d7ff"/><stop offset="1" stop-color="#b38cf3"/></linearGradient>
    <linearGradient id="s-purple" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#bc9cf5"/><stop offset="1" stop-color="#8565d3"/></linearGradient>
    <linearGradient id="s-peach" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd5aa"/><stop offset="1" stop-color="#f49b78"/></linearGradient>
    <linearGradient id="s-cream" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff6dc"/><stop offset="1" stop-color="#f3d7a1"/></linearGradient>`, `
    <ellipse cx="111" cy="145" rx="67" ry="11" fill="#6e5688" opacity=".13"/>
    <g transform="rotate(-6 111 91)" stroke="#634d8d" stroke-width="2.7" stroke-linejoin="round">
      <!-- curled tail as chunky polygon -->
      <path d="M67 113Q39 115 45 83q4-24 29-17 17 5 9 21-5 10-15 4 10-5 4-11-8-9-15 1-8 12 1 23 11 13 27 3Z" fill="url(#s-purple)"/>
      <path d="M50 86q4-15 17-13 7 2 6 7-12-3-16 7-2 6 1 12-11-2-8-13Z" fill="#eee4ff" stroke="none"/>
      <!-- body -->
      <path d="m72 95 40-35 38 29-22 38-47 1Z" fill="url(#s-lilac)"/>
      <path d="m72 95 40-35 10 44-41 24Z" fill="#c8afff"/>
      <path d="m112 60 38 29-28 15Z" fill="#a584e9"/>
      <!-- ears / head -->
      <path d="m111 72 4-42 29 32 25-20-3 48-26 22Z" fill="url(#s-peach)"/>
      <path d="m115 36 18 22-16 12Z" fill="#ffe7c7"/>
      <path d="m161 45-2 27-15 8Z" fill="#ffe7c7"/>
      <!-- muzzle -->
      <path d="m134 81 29-1-16 21-20-5Z" fill="url(#s-cream)"/>
      <path d="m163 80 8 4-8 5Z" fill="#65486e"/>
      <!-- legs -->
      <path d="m87 120 18 3-6 21-18-1Z" fill="#a584e9"/>
      <path d="m127 121 18-2 4 24-20 1Z" fill="#8c6ed7"/>
      <path d="m81 141 19 1-1 6-22 0Z" fill="#f1d7a3"/>
      <path d="m128 143 21-1 3 6-24 1Z" fill="#f1d7a3"/>
      <!-- eyes, brow and cheek -->
      <g fill="#49385e" stroke="none"><ellipse cx="143" cy="75" rx="2.8" ry="3.6"/><path d="M137 69q6-5 12-1" fill="none" stroke="#634d8d" stroke-width="2.5" stroke-linecap="round"/><path d="M140 87q5 5 10 1" fill="none" stroke="#634d8d" stroke-width="2.4" stroke-linecap="round"/></g>
      <ellipse cx="153" cy="91" rx="5" ry="3" fill="#f18f98" stroke="none" opacity=".8"/>
      <path d="m92 98 17-16" fill="none" stroke="#fff" stroke-width="3.3" stroke-linecap="round" opacity=".85"/>
    </g>
    <path d="m183 43 2 7 7 2-7 3-2 7-3-7-7-3 7-2z" fill="#fff2b7"/>
    <circle cx="47" cy="122" r="4" fill="#edc4ff"/>`),

  // 4 · Facto: a sturdy little wooden abacus
  wrap('facto', `
    <linearGradient id="a-wood" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd39a"/><stop offset="1" stop-color="#db8651"/></linearGradient>
    <linearGradient id="a-woodside" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#bd6c48"/><stop offset="1" stop-color="#94513f"/></linearGradient>
    <linearGradient id="a-red" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb1a0"/><stop offset="1" stop-color="#ee6f68"/></linearGradient>
    <linearGradient id="a-yellow" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe98e"/><stop offset="1" stop-color="#f8b943"/></linearGradient>
    <linearGradient id="a-blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a9d9ff"/><stop offset="1" stop-color="#6899df"/></linearGradient>
    <linearGradient id="a-green" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b7ebbb"/><stop offset="1" stop-color="#69ba83"/></linearGradient>`, `
    <ellipse cx="112" cy="145" rx="76" ry="12" fill="#85524b" opacity=".15"/>
    <g transform="rotate(5 110 91)" stroke="#81503e" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <!-- deep frame -->
      <path d="m42 40 16-10 128 14-14 12Z" fill="#ffd5a0"/>
      <path d="m172 56 14-12v82l-14 13Z" fill="url(#a-woodside)"/>
      <path d="m42 40 130 16v83L42 122Z" fill="url(#a-wood)"/>
      <path d="m42 40 14-10 130 14-14 12Z" fill="#ffe0b3"/>
      <!-- rods -->
      <path d="m66 44 0 82M97 48l0 82M128 51l0 82M159 55l0 82" fill="none" stroke="#9c6048" stroke-width="4"/>
      <path d="m64 48 0 73M95 52v73M126 55v74M157 59v74" fill="none" stroke="#fff0d2" stroke-width="1.6" opacity=".65"/>
      <!-- chunky beads -->
      <g><ellipse cx="66" cy="69" rx="11" ry="9" fill="url(#a-red)"/><ellipse cx="66" cy="95" rx="11" ry="9" fill="url(#a-red)"/><ellipse cx="97" cy="64" rx="11" ry="9" fill="url(#a-yellow)"/><ellipse cx="97" cy="91" rx="11" ry="9" fill="url(#a-yellow)"/><ellipse cx="128" cy="72" rx="11" ry="9" fill="url(#a-blue)"/><ellipse cx="128" cy="99" rx="11" ry="9" fill="url(#a-blue)"/><ellipse cx="159" cy="67" rx="11" ry="9" fill="url(#a-green)"/><ellipse cx="159" cy="93" rx="11" ry="9" fill="url(#a-green)"/></g>
      <!-- frame front lip -->
      <path d="m42 122 130 17-14 12-130-18Z" fill="url(#a-woodside)"/>
      <path d="m42 122 130 17v8L42 130Z" fill="#f3b27a"/>
      <!-- face on center bead -->
      <g fill="#714b42" stroke="none"><ellipse cx="125" cy="70" rx="1.8" ry="2.4"/><ellipse cx="131" cy="71" rx="1.8" ry="2.4"/><path d="M125 76q3 4 6 0" fill="none" stroke="#714b42" stroke-width="1.7"/></g>
      <path d="m52 42 16 2" fill="none" stroke="#fff7df" stroke-width="3" opacity=".8"/>
    </g>
    <path d="m184 32 2 7 7 2-7 3-2 7-3-7-7-3 7-2z" fill="#fff0b0"/>
    <circle cx="38" cy="91" r="4" fill="#ffb28b"/>`)
];

export function cover(index) {
  const n = Number.isInteger(index) ? index : Number(index);
  return covers[((Number.isFinite(n) ? n : 0) % covers.length + covers.length) % covers.length];
}
