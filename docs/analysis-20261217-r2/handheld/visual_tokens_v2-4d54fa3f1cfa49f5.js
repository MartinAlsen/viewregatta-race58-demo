// Shared proof authoring units are pixels at 1920 x 1080. World surfaces retain perspective.
export const PROOF_TOKENS = Object.freeze({
  family: 'ViewRegatta V2 Roboto',
  roles: Object.freeze({
    DISPLAY: Object.freeze({size:32, weight:600, tracking:0, line:40, opacity:1}),
    PRIMARY: Object.freeze({size:20, weight:500, tracking:0, line:28, opacity:1}),
    META: Object.freeze({size:11, weight:400, tracking:0, line:16, opacity:.8}),
  }),
  spacing: Object.freeze([4,8,12,16]), grid:4, safeEdge:36,
  backing:'rgba(8,24,39,.55)', contrastBacking:'rgba(8,24,39,.90)',
  ink:'#edf3f6', markRoomInk:'#53dff6', identityInk:'#081827', identityBacking:'#b6c5cf', separator:'rgba(183,205,218,.25)', separatorWidth:1,
  radius:0, rasterScale:3, referenceHeight:1080, worldPixelsPerMetre:10,
});
export const proofFont = role => `${PROOF_TOKENS.roles[role].weight} ${PROOF_TOKENS.roles[role].size}px "${PROOF_TOKENS.family}"`;
export async function installProofTokens(doc = document) {
  const face = new FontFace(PROOF_TOKENS.family,
    `url(${new URL('assets/visual-v2/Roboto.ttf', document.baseURI).href})`,
    {weight:'100 900', style:'normal', stretch:'normal'});
  doc.fonts.add(await face.load());
  await Promise.all(Object.keys(PROOF_TOKENS.roles).map(role => doc.fonts.load(proofFont(role))));
  const style = doc.documentElement.style;
  style.setProperty('--proof-font', `"${PROOF_TOKENS.family}"`);
  for (const [role, token] of Object.entries(PROOF_TOKENS.roles)) {
    for (const [key, value] of Object.entries(token)) style.setProperty(`--proof-${role.toLowerCase()}-${key}`,
      ['size','tracking','line'].includes(key) ? `${value}px` : value);
  }
  for (const size of PROOF_TOKENS.spacing) style.setProperty(`--proof-space-${size}`, `${size}px`);
  for (const key of ['backing','contrastBacking','ink','separator'])
    style.setProperty(`--proof-${key}`, PROOF_TOKENS[key]);
  style.setProperty('--proof-safe-edge', `${PROOF_TOKENS.safeEdge}px`);
  style.setProperty('--proof-rule', `${PROOF_TOKENS.separatorWidth}px`);
}
export function proofCanvas(width, height) {
  const canvas = document.createElement('canvas');
  const mobile = document.documentElement.classList.contains('mobile-replay');
  const edge = mobile ? 2048 : 8192;
  const scale = Math.min(mobile ? 1.5 : PROOF_TOKENS.rasterScale, edge / width, edge / height);
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  canvas.proofLogicalSize = {width, height, backingScale:scale};
  const g = canvas.getContext('2d'); g.scale(scale, scale);
  return canvas;
}
export function proofText(g, role, text, x, y, align = 'left') {
  g.save(); g.font = proofFont(role); g.textAlign = align; g.textBaseline = 'middle';
  g.globalAlpha *= PROOF_TOKENS.roles[role].opacity; g.fillStyle = PROOF_TOKENS.ink;
  g.fillText(String(text), x, y); g.restore();
}
export function proofTextCanvas(rows, {role='PRIMARY', padding=4, backing=true} = {}) {
  rows = [].concat(rows); const measure = document.createElement('canvas').getContext('2d');
  measure.font = proofFont(role); const line = PROOF_TOKENS.roles[role].line;
  const width = Math.ceil(Math.max(...rows.map(text => measure.measureText(String(text)).width))) + padding*2;
  const canvas = proofCanvas(width, rows.length*line+padding*2), g = canvas.getContext('2d');
  if (backing) {
    g.fillStyle = PROOF_TOKENS.backing;
    g.fillRect(0,0,width,canvas.proofLogicalSize.height);
  } else {
    // Canvas shadow measurements are in raster pixels, independent of the text transform.
    const scale = canvas.proofLogicalSize.backingScale;
    g.shadowColor = 'rgba(0,0,0,.7)';
    g.shadowBlur = 1.5 * scale;
    g.shadowOffsetY = scale;
  }
  rows.forEach((text,i) => proofText(g,role,text,width/2,padding+line*(i+.5),'center'));
  return canvas;
}

// Leaf text is mapped semantically after existing HUD rendering. Source words and timing are intact.
export function applyProofTextRoles(doc) {
  const display='#raceClock,#windSpd,.rankNum,.rc-score,.wg-rank,[data-proof-role="DISPLAY"]';
  const meta='#eventName,#raceBox .lbl,#signalChip,#ageChip,.team .tag,#wind .wlbl,#windDir,#wcredit,#stamp,.onboard-chip,.camera-still-badge,.rc-kicker,.tn-strip,.bc-cap,.wc-sub,.wc-event,.wc-head,.product-status,[data-proof-role="META"]';
  for(const el of doc.querySelectorAll?.('.overlay, .overlay *, #loading, #loading *') || []) {
    if(![...el.childNodes].some(node=>node.nodeType===3 && node.textContent.trim()))continue;
    // The footer wind label uses the size for this viewport.
    if(el.matches('.proof-footer-wind > span'))continue;
    if(doc.documentElement?.classList?.contains('recorded-opening-review') &&
        el.matches('#waitingCard .wc-head,#waitingCard .wc-event,#waitingCard .wc-sub')) {
      // The recorded title hierarchy is authored in the scoped stylesheet. Clear earlier inline
      // META assignments as well, since this mapper runs repeatedly after the card is populated.
      for(const key of ['font-size','font-weight','line-height','letter-spacing','color'])
        el.style.removeProperty(key);
      delete el.dataset.proofRole;
      continue;
    }
    const role=el.matches(display)?'DISPLAY':el.closest(meta)?'META':'PRIMARY';
    const markRoom=el.matches('.proof-mark-room-legend');
    const token=markRoom?{...PROOF_TOKENS.roles[role],size:32,line:38,weight:700}:PROOF_TOKENS.roles[role];
    el.dataset.proofRole=role;
    for(const [key,value] of Object.entries({'font-family':`"${PROOF_TOKENS.family}"`,
      'font-size':`${token.size}px`,'font-weight':token.weight,'line-height':`${token.line}px`,
      'letter-spacing':`${token.tracking}px`}))el.style.setProperty(key,value,'important');
    // Ink alpha applies once even when supporting text is nested in another META label.
    const raceClock = el.closest('.proof-race-clock');
    el.style.setProperty('color',raceClock ? (raceClock.dataset.phase==='pre' ? '#f1cd72' : '#78df9a')
      : markRoom ? PROOF_TOKENS.markRoomInk : el.matches('.proof-boat-number') ? PROOF_TOKENS.identityInk : `rgba(237,243,246,${token.opacity})`,'important');
    // Typography owns ink alpha, never container visibility. Status notices, finish labels,
    // transitions and rule legends retain their own CSS/runtime eligibility and fades.
  }
}
