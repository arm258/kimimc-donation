// รายชื่อฟอนต์ที่เลือกได้ + ตัวโหลดฟอนต์จาก Google Fonts (โหลดทีละฟอนต์ ตัวไหนพังก็ไม่ลากตัวอื่นพัง)
window.KD_FONTS = [
  ['ไทย อ่านง่าย', ['Prompt', 'Kanit', 'Mitr', 'Anuphan', 'Sarabun', 'Noto Sans Thai', 'Bai Jamjuree', 'Chakra Petch', 'K2D', 'Athiti', 'Pridi']],
  ['ไทย น่ารัก / ลายมือ', ['Itim', 'Mali', 'Sriracha', 'Charm', 'Pattaya', 'Chonburi']],
  ['IBM Plex', ['IBM Plex Sans Thai', 'IBM Plex Sans Thai Looped', 'IBM Plex Sans', 'IBM Plex Sans Condensed', 'IBM Plex Serif', 'IBM Plex Mono']],
  ['อังกฤษ / เกม (ตัวไทยจะใช้ฟอนต์หลัก)', ['Press Start 2P', 'Silkscreen', 'VT323', 'Bangers', 'Poppins']],
];
(function () {
  const W5 = ':wght@300;400;500;600;700';
  const WEIGHTS = { Itim: '', Sriracha: '', Pattaya: '', Chonburi: '', 'Press Start 2P': '', VT323: '', Bangers: '', Charm: ':wght@400;700', Silkscreen: ':wght@400;700' };
  const loaded = new Set();
  window.kdLoadFonts = function (list) {
    for (const f of new Set(list.filter(Boolean))) {
      if (loaded.has(f)) continue; loaded.add(f);
      const w = f in WEIGHTS ? WEIGHTS[f] : W5;
      const l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, '+')}${w}&display=swap`;
      document.head.appendChild(l);
    }
  };
  // ฟอนต์ที่มีตัวไทย ใช้เป็นตัวสำรองให้ฟอนต์อังกฤษ
  window.kdFontStack = (f, base) => `'${f || base || 'Mitr'}', '${base || 'Mitr'}', 'Mitr', 'Prompt', 'Noto Sans Thai', sans-serif`;
})();
