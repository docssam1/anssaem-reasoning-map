const HTML_TAGS = new Set(`div span p b strong i em small sup sub br hr ul ol li table caption thead tbody tr td th figure figcaption section article header footer label dl dt dd blockquote code pre style math mrow mi mn mo mtext mfrac msqrt mroot msub msup msubsup munderover mover munder mtable mtr mtd mfenced menclose semantics annotation svg g defs marker circle line ellipse rect polygon polyline path text tspan title desc use image clippath mask pattern lineargradient radialgradient stop`.split(/\s+/));
const ATTRS = new Set(`viewbox preserveaspectratio role aria-label aria-hidden class width height x y dx dy r rx ry cx cy x1 x2 y1 y2 d points fill stroke stroke-width stroke-linecap stroke-dasharray stroke-linejoin stroke-opacity stroke-dashoffset opacity fill-opacity fill-rule transform font-size font-family font-weight font-style text-anchor dominant-baseline alignment-baseline paint-order vector-effect clip-path mask marker-start marker-end marker-mid markerwidth markerheight markerunits refx refy orient gradientunits gradienttransform offset stop-color stop-opacity patternunits colspan rowspan cellpadding cellspacing scope open start reversed value type name for mathvariant mathsize mathcolor mathbackground display stretchy fence separator accent notation lspace rspace linethickness bevelled scriptlevel`.split(/\s+/));
const IDREF_ATTRS = new Set(['for', 'aria-labelledby', 'aria-describedby']);
const URL_ATTRS = new Set(['fill', 'stroke', 'clip-path', 'mask', 'marker-start', 'marker-end', 'marker-mid']);
const CSS_PROPERTIES = new Set(`accent-color align-content align-items align-self aspect-ratio background background-color background-image background-position background-repeat background-size block-size border border-block border-block-color border-block-style border-block-width border-bottom border-bottom-color border-bottom-left-radius border-bottom-right-radius border-bottom-style border-bottom-width border-collapse border-color border-left border-left-color border-left-style border-left-width border-radius border-right border-right-color border-right-style border-right-width border-spacing border-style border-top border-top-color border-top-left-radius border-top-right-radius border-top-style border-top-width border-width box-sizing clip-path color column-gap columns cursor direction display fill fill-opacity fill-rule flex flex-basis flex-direction flex-grow flex-shrink flex-wrap float font font-family font-size font-style font-variant font-weight gap grid grid-area grid-auto-columns grid-auto-flow grid-auto-rows grid-column grid-row grid-template grid-template-areas grid-template-columns grid-template-rows height inline-size justify-content justify-items justify-self letter-spacing line-height list-style list-style-position list-style-type margin margin-block margin-block-end margin-block-start margin-bottom margin-inline margin-inline-end margin-inline-start margin-left margin-right margin-top mask max-block-size max-height max-inline-size max-width min-block-size min-height min-inline-size min-width object-fit object-position opacity order overflow overflow-x overflow-y padding padding-block padding-block-end padding-block-start padding-bottom padding-inline padding-inline-end padding-inline-start padding-left padding-right padding-top paint-order pointer-events position right stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-opacity stroke-width tab-size table-layout text-align text-anchor text-decoration text-indent text-overflow text-rendering text-transform top transform transform-box transform-origin transform-style unicode-bidi vertical-align vector-effect visibility white-space width word-break word-spacing writing-mode z-index`.split(/\s+/));
for (const property of `bottom box-shadow break-after break-before break-inside clip column-count column-fill content dominant-baseline filter font-feature-settings font-kerning font-language-override font-optical-sizing font-size-adjust font-stretch font-variant-alternates font-variant-caps font-variant-east-asian font-variant-emoji font-variant-ligatures font-variant-numeric font-variant-position font-variation-settings grid-column-end grid-column-start grid-row-end grid-row-start left list-style-image marker-end math-depth math-style outline outline-color outline-offset outline-style outline-width overflow-wrap overscroll-behavior-x overscroll-behavior-y row-gap scroll-margin-block-end scroll-margin-block-start scroll-padding-block-end scroll-padding-block-start text-decoration-color text-decoration-line text-decoration-style text-decoration-thickness text-shadow text-underline-offset text-wrap-mode text-wrap-style transition-behavior transition-delay transition-duration transition-property transition-timing-function`.split(/\s+/)) CSS_PROPERTIES.add(property);

function cleanProviderCSS(css) {
  const clean = String(css || '')
    .replace(/@import\b[^;]*(?:;|$)/gi, '')
    .replace(/url\(\s*(?!['"]?#)[^)]*\)/gi, 'none')
    .replace(/expression\s*\([^)]*\)/gi, '');
  if (typeof CSSStyleSheet !== 'function') return '';
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(clean);
    const walk = rules => {
      let out = '';
      for (const rule of rules) {
        if (rule.type === 1) {
          const selectors = rule.selectorText.split(',').map(s => s.trim());
          if (!selectors.length || selectors.some(s => !s || /:host|::slotted|::part|\b(?:html|body)\b/i.test(s))) continue;
          const style = [];
          for (let i = 0; i < rule.style.length; i++) {
            const name = rule.style[i].toLowerCase();
            const value = rule.style.getPropertyValue(name).trim();
            if ((!CSS_PROPERTIES.has(name) && !/^border-(left|right|top|bottom)-(color|width|style)$/.test(name) && !/^--[\w-]{1,64}$/.test(name)) || /url\s*\((?!\s*['"]?#)|expression\s*\(|javascript:/i.test(value)) continue;
            style.push(`${name}:${value}${rule.style.getPropertyPriority(name) ? ' !important' : ''}`);
          }
          if (style.length) out += `${selectors.join(',')}{${style.join(';')}}`;
        } else if ((rule.constructor?.name === 'CSSScopeRule' || rule.type === 18) && rule.cssRules) {
          const start = rule.start || '.provider-visual';
          const end = rule.end ? ` to (${rule.end})` : '';
          if (/^[.#\w-][^{}]*$/.test(start) && (!rule.end || /^[.#\w-][^{}]*$/.test(rule.end))) out += `@scope (${start})${end}{${walk(rule.cssRules)}}`;
        } else if ((rule.type === 4 || rule.type === 12 || rule.type === 17) && rule.cssRules) {
          const condition = rule.conditionText || '';
          if (condition && !/[{};]|url\s*\(/i.test(condition)) out += `${rule.cssText.slice(0, rule.cssText.indexOf('{'))}{${walk(rule.cssRules)}}`;
        }
      }
      return out;
    };
    return walk(sheet.cssRules);
  } catch {
    return '';
  }
}

function safeClass(value) {
  return value.split(/\s+/).filter(x => /^[\w-]{1,80}$/.test(x)).join(' ');
}

let providerSource,providerSheet;

function sanitize(markup) {
  markup = String(markup || '');
  if (/^\s*<(?:g|defs|marker|circle|line|ellipse|rect|polygon|polyline|path|text|use)\b/i.test(markup)) {
    markup = `<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`;
  }
  const template = document.createElement('template');
  template.innerHTML = markup;
  const ids = new Set([...template.content.querySelectorAll('[id]')].map(n => n.id).filter(id => /^[\w.-]+$/.test(id)));

  for (const node of template.content.querySelectorAll('*')) {
    const tag = node.localName.toLowerCase();
    if (tag==='image' && (node.namespaceURI!=='http://www.w3.org/2000/svg' || !/^\.\/assets\/basic\/[uml]\d{1,3}[ab][01]k?\.svg$/.test(node.getAttribute('href')||''))) {
      node.remove();
      continue;
    }
    if (!HTML_TAGS.has(tag)) {
      node.remove();
      continue;
    }
    for (const attr of [...node.attributes]) {
      const key = attr.name.toLowerCase();
      const value = attr.value.trim();
      if (tag==='image' && key==='href') continue;
      if (key === 'id') {
        if (!ids.has(value)) node.removeAttribute(attr.name);
      } else if (key === 'style') {
        // Preserve dimensions of grid puzzles, borders and marks without loading resources.
        const safe=value.split(';').filter(x=>{
          if(x.split(':').length!==2)return false;
          const [part,rule]=x.split(':').map(v=>v.trim());
          return rule && (CSS_PROPERTIES.has(part) || /^--[\w-]+$/.test(part)) &&
            /^[\w\s#%,.()+\-]+$/.test(rule) && !/(url|expression|image-set|fixed|sticky)/i.test(rule);
        });
        node.setAttribute('style',safe.join(';'));
      } else if (key === 'class') {
        const next = safeClass(value);
        next ? node.setAttribute('class', next) : node.removeAttribute('class');
      } else if ((key === 'href' || key === 'xlink:href') && (tag === 'use' || tag === 'a')) {
        if (!/^#[\w.-]+$/.test(value)) node.removeAttribute(attr.name);
      } else if (IDREF_ATTRS.has(key)) {
        const refs = value.split(/\s+/).filter(ref => ids.has(ref));
        refs.length ? node.setAttribute(attr.name, refs.join(' ')) : node.removeAttribute(attr.name);
      } else if (URL_ATTRS.has(key) && /url\s*\(/i.test(value)) {
        const match = /^url\(\s*['"]?#([\w.-]+)['"]?\s*\)$/i.exec(value);
        if (match && ids.has(match[1])) node.setAttribute(attr.name, `url(#${match[1]})`);
        else node.removeAttribute(attr.name);
      } else if (!ATTRS.has(key)) {
        node.removeAttribute(attr.name);
      }
    }
  }

  // Rewrite only fragment references after all IDs are known. External URLs and
  // unrecognized fragments are discarded.
  for (const node of template.content.querySelectorAll('*')) {
    for (const attr of [...node.attributes]) {
      const key = attr.name.toLowerCase();
      const value = attr.value.trim();
      if ((key === 'href' || key === 'xlink:href') && value.startsWith('#')) {
        if (!ids.has(value.slice(1))) node.removeAttribute(attr.name);
      } else if (IDREF_ATTRS.has(key)) {
        const refs = value.split(/\s+/).filter(ref => ids.has(ref));
        refs.length ? node.setAttribute(attr.name, refs.join(' ')) : node.removeAttribute(attr.name);
      } else if (URL_ATTRS.has(key) && /url\s*\(/i.test(value)) {
        const match = /^url\(\s*#([\w.-]+)\s*\)$/i.exec(value);
        if (match && ids.has(match[1])) node.setAttribute(attr.name, `url(#${match[1]})`);
        else node.removeAttribute(attr.name);
      }
    }
  }
  return template.content;
}

/** Safely render bank-provided editable HTML/SVG/MathML visual markup. */
export function drawVisual(host, markup) {
  if (!host) return;
  host.replaceChildren();
  if(host.shadowRoot){host.shadowRoot.replaceChildren();host.shadowRoot.adoptedStyleSheets=[]}
  host.classList.add('illustration');
  if (!markup) return;

  const fragment = sanitize(markup);
  const diagramStyles = [...fragment.querySelectorAll('style')].map(style => {
    const css = cleanProviderCSS(style.textContent);
    style.remove();
    return css;
  }).filter(Boolean);
  const provider = fragment.querySelector('.provider-visual, .book2-normalized');
  const useProviderCSS = Boolean(provider && window.providerCSS);
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  root.replaceChildren();

  const base = document.createElement('style');
  base.textContent = `:host{display:block;min-width:0;width:100%}.visual-content{display:block;width:100%;max-width:100%;max-height:48vh;overflow:auto;color:inherit;font:inherit}.visual-content svg{display:block;width:100%;max-width:100%;max-height:48vh;height:auto;margin-inline:auto}@media print{.visual-content{height:auto;max-height:78mm;overflow:hidden!important}.visual-content svg{display:block;width:auto;max-width:100%;height:auto;max-height:78mm;overflow:hidden!important;margin-inline:auto}}.visual-content figure{margin:0}.visual-content .b1-cell-grid{border:1px solid #a8977f}.visual-content .b1-cell-grid i{border:1px solid #d8cdb7}.visual-content .b1-cell-grid i.filled{background:#f4ce6a;border-color:#a16d24}.visual-content .b1-pattern figcaption{font-size:13px}.visual-content .gfield-data-table :is(td,th){border:1px solid #65888c;padding:6px}.visual-content table{border-collapse:collapse}.visual-content math{font-family:serif}.visual-content [hidden]{display:none!important}`;
  if(host.classList.contains('lesson-visual')){
    base.textContent+='@media screen and (orientation:landscape) and (min-width:560px){.visual-content,.visual-content svg{max-height:var(--fb-height,48vh)}:host(.lesson-visual){min-height:0}}';
  }
  // Fit both the wrapper and the diagram to the worksheet's smaller answer slot.
  if (host.classList.contains('worksheet-visual')) {
    base.textContent += `:host {--diagram-limit:min(48vh,100mm)}
      :host(.worksheet-solution-visual) {--diagram-limit:min(48vh,75mm)}
      @media print {
        :host {--diagram-limit:78mm}
        :host(.worksheet-solution-visual) {--diagram-limit:65mm}
      }
      .visual-content, .visual-content svg {max-height:var(--diagram-limit)}`;
  }
  root.append(base);
  for (const css of diagramStyles) {
    const style = document.createElement('style');
    style.textContent = css;
    root.append(style);
  }
  if (useProviderCSS) {
    if(providerSource!==window.providerCSS){
      providerSource=window.providerCSS;
      providerSheet=new CSSStyleSheet();
      providerSheet.replaceSync(cleanProviderCSS(providerSource));
    }
    root.adoptedStyleSheets=[providerSheet];
  }
  const content = document.createElement('div');
  content.className = 'visual-content';
  content.append(fragment);
  root.append(content);

  for (const svg of content.querySelectorAll('svg')) {
    if (svg.getAttribute('viewBox')) continue;
    const width = parseFloat(svg.getAttribute('width'));
    const height = parseFloat(svg.getAttribute('height'));
    if (width > 0 && height > 0) svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    else requestAnimationFrame(() => {
      if (!svg.isConnected) return;
      try {
        const box = svg.getBBox();
        if (box.width && box.height) svg.setAttribute('viewBox', [box.x - 6, box.y - 6, box.width + 12, box.height + 12].join(' '));
      } catch { /* Some SVGs have no measurable geometry yet. */ }
    });
  }
}

export { sanitize as sanitizeVisualMarkup, cleanProviderCSS };
