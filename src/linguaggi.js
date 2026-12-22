const PIXEL = 200;

const RISERVA = {
  "MatteoBraida-ITS/Academy": {
    JavaScript: 146469,
    PLpgSQL: 10981,
    CSS: 4356,
    HTML: 694,
    Dockerfile: 524,
  },
  "MatteoBraida-ITS/Omnis-Scuola": {
    JavaScript: 35385,
    Python: 12277,
    CSS: 7418,
    HTML: 360,
  },
  "MatteoBraida-ITS/app-permessi": {
    JavaScript: 91728,
    PLpgSQL: 11336,
    CSS: 4356,
    HTML: 689,
    Dockerfile: 457,
  },
};

async function leggi(repo) {
  try {
    const risposta = await fetch(
      `https://api.github.com/repos/${repo}/languages`,
      {
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!risposta.ok) throw new Error(`GitHub ha risposto ${risposta.status}`);
    const dati = await risposta.json();
    return Object.keys(dati).length ? dati : (RISERVA[repo] ?? {});
  } catch {
    return RISERVA[repo] ?? {};
  }
}

function raggruppa(dati) {
  const voci = Object.entries(dati).sort((a, b) => b[1] - a[1]);
  if (voci.length <= 4) return voci;
  const altro = voci.slice(3).reduce((somma, [, byte]) => somma + byte, 0);
  return [...voci.slice(0, 3), ["Altro", altro]];
}

function creaPixel(indice) {
  const pixel = document.createElement("span");
  pixel.className = `pixel l${indice}`;
  return pixel;
}

export async function mostraLinguaggi(blocco) {
  const linguaggi = raggruppa(await leggi(blocco.dataset.repo));
  const totale = linguaggi.reduce((somma, [, byte]) => somma + byte, 0);
  const matrice = blocco.querySelector(".matrice");
  const legenda = blocco.querySelector(".legenda");

  let fatti = 0;
  let cumulo = 0;
  linguaggi.forEach(([nome, byte], i) => {
    cumulo += byte;
    const fine = Math.round((cumulo / totale) * PIXEL);
    for (; fatti < fine; fatti++) matrice.append(creaPixel(i));

    const percento = (byte / totale).toLocaleString("it-IT", {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    const voce = document.createElement("li");
    const segno = creaPixel(i);
    segno.setAttribute("aria-hidden", "true");
    voce.append(segno, `${nome} ${percento}`);
    legenda.append(voce);
  });
}
