const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function renderGiftContent(letter) {
  return `${letter.echo ? `<p class="letter-echo">${escape(letter.echo)}</p>` : ''}<div class="letter-body">${letter.paragraphs.map(p => `<p>${escape(p)}</p>`).join('')}</div><div class="letter-signature"><p>Te amo mucho.</p><strong>Tu gordito.</strong></div><p class="letter-postscript"><b>P. D.</b> ${escape(letter.postscript)}</p>`;
}

export function letterToText(letter) {
  return [`Día ${letter.day} · ${letter.title}`, letter.period, '', ...letter.paragraphs.flatMap(p => [p, '']), 'Te amo mucho.', 'Tu gordito.', '', `P. D. ${letter.postscript}`].join('\n');
}

export function downloadLetter(letter) {
  const url = URL.createObjectURL(new Blob([letterToText(letter)], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url; link.download = `Carta-${String(letter.day).padStart(2,'0')}-de-tu-gordito.txt`;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
