/**
 * helpers.js — composants docx chartés ANDRAGOPS Académie
 * Charte : CLAUDE.md §2. Police Calibri partout, aucun emoji, acronymes en majuscules.
 * API reprise du module du projet « Territoire Prêt » :
 *   P, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, writeDoc
 */

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, Footer, Header,
  PageNumber, ShadingType, VerticalAlign, TabStopType, convertInchesToTwip,
} = require('docx');
const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------- charte §2
const C = {
  navy:      '0F2D4B',
  bleu:      '1F4E79',
  or:        'C9A66B',
  creme:     'FAF7F2',
  blanc:     'FFFFFF',
  bleuClair: 'D9E2F3',
  rouge:     'C00000',
  vert:      '2E6B3E',
  gris:      '595959',
};

const FONT = 'Calibri';

// Tailles en demi-points (docx) : 11 pt = 22
const SZ = { corps: 22, petit: 19, mini: 17, h1: 32, h2: 26, h3: 23, titre: 56, sous: 28 };

// ------------------------------------------------------------------ runs
/** Run en gras. Usage : P([B('Attention : '), N('texte normal')]) */
const B = (text, opts = {}) => new TextRun({
  text: String(text), bold: true, font: FONT,
  size: opts.size || SZ.corps, color: opts.color || C.navy, italics: !!opts.italics,
});

/** Run normal. */
const N = (text, opts = {}) => new TextRun({
  text: String(text), font: FONT,
  size: opts.size || SZ.corps, color: opts.color || '000000',
  italics: !!opts.italics, bold: !!opts.bold, underline: opts.underline ? {} : undefined,
});

const toRuns = (content, opts = {}) => {
  if (Array.isArray(content)) return content;
  if (typeof content === 'string') return [N(content, opts)];
  return [content];
};

// ------------------------------------------------------------ paragraphes
/**
 * Paragraphe de corps de texte.
 * opts : { align, before, after, bullet (0..2), color, size, italics, indent, keepNext }
 */
function P(content, opts = {}) {
  const cfg = {
    children: toRuns(content, opts),
    spacing: { before: opts.before ?? 0, after: opts.after ?? 120, line: opts.line ?? 259 },
    alignment: opts.align || AlignmentType.JUSTIFIED,
    keepNext: !!opts.keepNext,
  };
  if (opts.bullet !== undefined && opts.bullet !== false) {
    cfg.bullet = { level: opts.bullet === true ? 0 : opts.bullet };
    cfg.alignment = opts.align || AlignmentType.LEFT;
  }
  if (opts.numbering) cfg.numbering = opts.numbering;
  if (opts.indent) cfg.indent = opts.indent;
  return new Paragraph(cfg);
}

/** Puce de premier niveau (raccourci). */
const LI = (content, opts = {}) => P(content, { ...opts, bullet: opts.bullet ?? 0, after: opts.after ?? 60 });

/** Titre de niveau 1 — navy, filet or au-dessus. */
function H1(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text: String(text), bold: true, font: FONT, size: SZ.h1, color: C.navy })],
    spacing: { before: opts.before ?? 320, after: opts.after ?? 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.or, space: 4 } },
    keepNext: true,
    pageBreakBefore: !!opts.pageBreakBefore,
  });
}

/** Titre de niveau 2 — bleu. */
function H2(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text: String(text), bold: true, font: FONT, size: SZ.h2, color: C.bleu })],
    spacing: { before: opts.before ?? 260, after: opts.after ?? 120 },
    keepNext: true,
  });
}

/** Titre de niveau 3 — navy, plus petit. */
function H3(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text: String(text), bold: true, font: FONT, size: SZ.h3, color: C.navy })],
    spacing: { before: opts.before ?? 200, after: opts.after ?? 80 },
    keepNext: true,
  });
}

const spacer = (n = 1) => new Paragraph({
  children: [new TextRun({ text: '', font: FONT, size: SZ.corps })],
  spacing: { after: 120 * n },
});

const pageBreak = () => new Paragraph({ children: [], pageBreakBefore: true });

// ------------------------------------------------------------------ tables
const cellBorders = (color = C.bleuClair) => ({
  top:    { style: BorderStyle.SINGLE, size: 4, color },
  bottom: { style: BorderStyle.SINGLE, size: 4, color },
  left:   { style: BorderStyle.SINGLE, size: 4, color },
  right:  { style: BorderStyle.SINGLE, size: 4, color },
});

/**
 * Tableau charté.
 * rows : tableau de lignes ; chaque ligne est un tableau de cellules.
 *        Une cellule est une chaîne, ou { t: 'texte', bold, color, fill, align, span }.
 * opts : { widths: [%], header: true, zebra: true, fontSize }
 */
function tbl(rows, opts = {}) {
  const widths = opts.widths;
  const size = opts.fontSize || SZ.petit;
  const hasHeader = opts.header !== false;

  const trs = rows.map((row, ri) => {
    const isHead = hasHeader && ri === 0;
    const zebra = opts.zebra !== false && !isHead && (ri % 2 === 0);

    const cells = row.map((raw, ci) => {
      const c = (typeof raw === 'object' && raw !== null) ? raw : { t: raw };
      const fill = c.fill || (isHead ? C.navy : (zebra ? C.creme : C.blanc));
      const color = c.color || (isHead ? C.blanc : '000000');
      const bold = c.bold !== undefined ? c.bold : isHead;

      const lines = String(c.t ?? '').split('\n');
      const children = lines.map((ln, li) => new Paragraph({
        children: [new TextRun({ text: ln, bold, font: FONT, size, color })],
        alignment: c.align || (isHead ? AlignmentType.CENTER : AlignmentType.LEFT),
        spacing: { before: li === 0 ? 40 : 0, after: li === lines.length - 1 ? 40 : 0 },
      }));

      const cfg = {
        children,
        shading: { type: ShadingType.CLEAR, fill, color: 'auto' },
        borders: cellBorders(isHead ? C.navy : C.bleuClair),
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 60, bottom: 60, left: 110, right: 110 },
      };
      if (widths && widths[ci] !== undefined) cfg.width = { size: widths[ci], type: WidthType.PERCENTAGE };
      if (c.span) cfg.columnSpan = c.span;
      return new TableCell(cfg);
    });

    return new TableRow({ children: cells, tableHeader: isHead, cantSplit: true });
  });

  return new Table({
    rows: trs,
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: 'fixed',
  });
}

// ------------------------------------------------------------------ encadré
/**
 * Encadré / bloc d'appel.
 * opts : { titre, ton: 'info'|'alerte'|'ok'|'or', widths }
 * Rendu par un tableau à une cellule : filet gauche coloré, fond crème.
 */
function box(content, opts = {}) {
  const ton = opts.ton || 'info';
  const accent = { info: C.bleu, alerte: C.rouge, ok: C.vert, or: C.or }[ton] || C.bleu;
  const fill = opts.fill || C.creme;

  const paras = [];
  if (opts.titre) {
    paras.push(new Paragraph({
      children: [new TextRun({ text: String(opts.titre), bold: true, font: FONT, size: SZ.corps, color: accent })],
      spacing: { after: 80 },
    }));
  }
  const items = Array.isArray(content) && content[0] instanceof Paragraph ? content : null;
  if (items) {
    paras.push(...items);
  } else if (Array.isArray(content) && typeof content[0] === 'string') {
    content.forEach((t, i) => paras.push(new Paragraph({
      children: [N(t)],
      spacing: { after: i === content.length - 1 ? 0 : 80 },
      alignment: AlignmentType.JUSTIFIED,
    })));
  } else {
    paras.push(new Paragraph({
      children: toRuns(content),
      alignment: AlignmentType.JUSTIFIED,
    }));
  }

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: 'fixed',
    rows: [new TableRow({
      cantSplit: false,
      children: [new TableCell({
        children: paras,
        shading: { type: ShadingType.CLEAR, fill, color: 'auto' },
        borders: {
          top:    { style: BorderStyle.SINGLE, size: 4, color: fill },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: fill },
          right:  { style: BorderStyle.SINGLE, size: 4, color: fill },
          left:   { style: BorderStyle.SINGLE, size: 24, color: accent },
        },
        margins: { top: 140, bottom: 140, left: 200, right: 160 },
      })],
    })],
  });
}

// --------------------------------------------------------------- page de garde
/**
 * Page de garde chartée.
 * opts : { titre, sousTitre, meta: [ [label, valeur], ... ], mention, statut }
 */
function cover(opts = {}) {
  const out = [];
  out.push(new Paragraph({
    children: [new TextRun({ text: 'ANDRAGOPS ACADÉMIE', bold: true, font: FONT, size: SZ.sous, color: C.or,
      characterSpacing: 40 })],
    spacing: { before: 1400, after: 40 },
    alignment: AlignmentType.LEFT,
  }));
  out.push(new Paragraph({
    children: [new TextRun({ text: '', font: FONT, size: 8 })],
    border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.or, space: 2 } },
    spacing: { after: 320 },
  }));
  out.push(new Paragraph({
    children: [new TextRun({ text: String(opts.titre || ''), bold: true, font: FONT, size: SZ.titre, color: C.navy })],
    spacing: { after: 160 },
    alignment: AlignmentType.LEFT,
  }));
  if (opts.sousTitre) {
    out.push(new Paragraph({
      children: [new TextRun({ text: String(opts.sousTitre), font: FONT, size: SZ.sous, color: C.bleu })],
      spacing: { after: 480 },
      alignment: AlignmentType.LEFT,
    }));
  }
  if (opts.statut) {
    out.push(box(opts.statut.texte, { titre: opts.statut.titre, ton: opts.statut.ton || 'alerte' }));
    out.push(spacer(2));
  }
  if (opts.meta && opts.meta.length) {
    out.push(tbl(opts.meta.map(([l, v]) => [{ t: l, bold: true, color: C.navy, fill: C.bleuClair }, { t: v }]),
      { widths: [34, 66], header: false, zebra: false, fontSize: SZ.petit }));
  }
  if (opts.mention) {
    out.push(spacer(2));
    out.push(new Paragraph({
      children: [new TextRun({ text: String(opts.mention), font: FONT, size: SZ.mini, color: C.gris, italics: true })],
      alignment: AlignmentType.LEFT,
    }));
  }
  return out;
}

// ------------------------------------------------------------------ document
/**
 * Écrit le document.
 * opts : { file, sujet, children, landscape }
 * Footer imposé §2 : « ANDRAGOPS Académie · <sujet> » + numéro de page.
 */
async function writeDoc(opts) {
  const { file, sujet, children } = opts;

  const footer = new Footer({
    children: [
      new Paragraph({
        children: [new TextRun({ text: '', font: FONT, size: 8 })],
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.or, space: 1 } },
        spacing: { after: 60 },
      }),
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: opts.landscape ? 14400 : 9360 }],
        children: [
          new TextRun({ text: `ANDRAGOPS Académie · ${sujet}`, font: FONT, size: SZ.mini, color: C.navy }),
          new TextRun({ text: '\t', font: FONT, size: SZ.mini }),
          new TextRun({ text: 'Page ', font: FONT, size: SZ.mini, color: C.gris }),
          new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: SZ.mini, color: C.gris }),
          new TextRun({ text: ' / ', font: FONT, size: SZ.mini, color: C.gris }),
          new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: SZ.mini, color: C.gris }),
        ],
      }),
    ],
  });

  const doc = new Document({
    creator: 'ANDRAGOPS Académie',
    title: sujet,
    description: sujet,
    styles: {
      default: {
        document: { run: { font: FONT, size: SZ.corps, color: '000000' } },
      },
      paragraphStyles: [
        { id: 'Normal', name: 'Normal', run: { font: FONT, size: SZ.corps } },
      ],
    },
    sections: [{
      properties: {
        page: {
          size: opts.landscape ? { width: 16838, height: 11906, orientation: 'landscape' } : undefined,
          margin: { top: 1134, bottom: 1134, left: 1134, right: 1134, footer: 567 },
        },
      },
      footers: { default: footer },
      children,
    }],
  });

  const buf = await Packer.toBuffer(doc);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
  console.log(`OK  ${path.basename(file)}  (${(buf.length / 1024).toFixed(0)} ko)`);
  return file;
}

module.exports = {
  C, FONT, SZ, AlignmentType,
  P, LI, H1, H2, H3, B, N, tbl, box, spacer, pageBreak, cover, writeDoc,
};
