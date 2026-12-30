'use strict';
/* pinta o tema antes de a tela aparecer, para o modo escuro não piscar branco ao abrir */
try {
  const t = JSON.parse(localStorage.getItem('df-ajustes') || '{}').tema;
  if (t === 'escuro' || (t === 'celular' && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.dataset.tema = 'escuro';
    document.querySelector('meta[name="theme-color"]').content = '#13161b';
  }
} catch (e) { /* fica o claro; app.js cuida do resto */ }
