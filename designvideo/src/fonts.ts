import {continueRender, delayRender, staticFile} from 'remotion';

// Chargement de la police Anton depuis public/Anton.woff2
// Pattern officiel Remotion pour les polices locales (sans useEffect/useState)
const waitForFont = delayRender('Loading Anton font');

const font = new FontFace('Anton', `url('${staticFile('Anton.woff2')}')`);

font
  .load()
  .then(() => {
    document.fonts.add(font);
    continueRender(waitForFont);
  })
  .catch((err) => {
    console.log('Anton font load error:', err);
    continueRender(waitForFont);
  });

export const ANTON = 'Anton';
