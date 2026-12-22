const archivo = (() => {
 const defs = `<svg class="supplies" width="0" height="0" aria-hidden="true"><defs>
 <filter id="grain" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence baseFrequency=".4" numOctaves="3" result="rough"/><feDisplacementMap in="SourceGraphic" in2="rough" scale="3"/></filter>
 <linearGradient id="violet" x2=".35" y2="1"><stop stop-color="#f4bfff"/><stop offset=".12" stop-color="#bb5bff"/><stop offset=".65" stop-color="#9024f2"/><stop offset="1" stop-color="#5910c2"/></linearGradient>
 <linearGradient id="mint" x2=".55" y2="1"><stop stop-color="#dafff9"/><stop offset=".25" stop-color="#59f8eb"/><stop offset=".8" stop-color="#00bcb9"/><stop offset="1" stop-color="#017f95"/></linearGradient>
 <linearGradient id="sheet" x2=".28" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#fbfaff"/><stop offset="1" stop-color="#c5affc"/></linearGradient>
 <g id="glove" filter="url(#grain)" stroke="#5912a7" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round">
 <path fill="white" d="M17 8Q23 -7 7 -18Q-9 -29 -12 -20Q-14 -15 -6 -10Q-25 -21 -27 -10Q-28 -5 -16 1Q-31 -1 -25 9Q-14 25 5 19Q13 17 17 8Z"/>
 <path fill="none" d="M-6 -10l6 5M-16 1l8 4"/></g>
 <g id="note"><rect width="81" height="90" rx="7" fill="url(#sheet)" stroke="#cfc2f9" stroke-width="2"/>
 <path d="M14 16h28M14 28h52M14 40h40" stroke="#b897fa" stroke-width="6" stroke-linecap="round"/></g>
 <g id="flecks" stroke="#14d7ce" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#grain)"><path d="M0 0l-12 -4M7 -11L0 -23M20 -15l1 -10"/></g>
 </defs></svg>`
 function hand(x,y,arm){
  return `<path class="wrist" d="${arm}" filter="url(#grain)" stroke-width="6" fill="none" stroke-linecap="round"/><use href="#glove" x="${x}" y="${y}"/>`
 }
 const review = `<svg class="doodle review" viewBox="0 0 226 160" aria-hidden="true">
 <g transform="translate(31 22) rotate(-10 44 54)"><rect x="-8" y="-5" width="98" height="118" rx="12" fill="url(#violet)"/><use href="#note" y="6"/><rect x="19" y="-10" width="45" height="14" rx="6" fill="url(#mint)"/>
 <g class="seal" transform="translate(41 69)"><circle r="23" fill="white" stroke="#00bbae" stroke-width="5"/><path d="M-12 0l8 8 16 -18" stroke="#00bbae" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>
 <g class="search"><path d="M97 83L151 118" stroke="#481379" stroke-width="21" stroke-linecap="round"/><path d="M97 80L151 115" stroke="url(#violet)" stroke-width="16" stroke-linecap="round"/>
 <circle cx="80" cy="68" r="32" fill="#1de7eb" fill-opacity=".34" stroke="url(#mint)" stroke-width="10"/><path d="M61 62q4 -13 18 -14" stroke="white" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${hand(142,106,'M151 116Q205 153 194 90Q188 55 220 55')}</g>
 <g class="stamp"><path d="M56 83v-9q0 -14 16 -14h30q18 0 18 14v9Z" fill="url(#violet)"/><rect x="50" y="80" width="75" height="10" rx="4" fill="#180d53"/><path d="M76 61Q78 49 69 33C57 -3 120 -3 106 33L98 61Z" fill="url(#mint)"/>${hand(116,35,'M126 43Q161 100 189 51Q202 25 218 36')}</g>
 <use class="shine" href="#flecks" x="21" y="42"/></svg>`
 function folder(i){
  const color=i===1?'mint':'violet'
  return `<svg class="doodle folder folder-${i}" viewBox="0 0 226 158" aria-hidden="true">
  <path d="M24 131L15 51Q14 38 28 38H61L76 51H138Q148 51 148 60V133Z" fill="#4c14a2"/>
  <g class="papers">
   ${i>0?'<use href="#note" transform="translate(28 44) rotate(-12)" class="back"/>':''}
   ${i===2?'<use href="#note" transform="translate(62 21) rotate(10)" class="rear"/>':''}
   <use href="#note" transform="translate(47 28) rotate(-3)"/>
   ${hand(136,45,'M150 56C165 107 191 88 188 61S206 18 219 29')}
  </g>
  <g class="flap"><path d="M25 136L17 81Q15 70 28 70H86L98 59H148Q161 59 159 73L148 136Q146 146 135 146H37Q26 146 25 136Z" fill="url(#${color})" stroke="${i===1?'#009ba8':'#8123d6'}" stroke-width="2"/>
  <path d="M29 77H88L101 66H144" stroke="#fff" stroke-opacity=".58" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${['M69 109l12 12 23 -26','M62 98h50M62 112h35M62 126h42','M81 106l-6 6a10 10 0 0 1 -14 -14l10 -10a10 10 0 0 1 14 0M93 105l6 -6a10 10 0 0 1 14 14l-10 10a10 10 0 0 1 -14 0M77 115l20 -20'].map((d,k)=>i===k?'<path d="'+d+'" stroke="white" stroke-width="6" stroke-linecap="round" fill="none"/>':'').join('')}</g>
  <use href="#flecks" x="20" y="29"/></svg>`
 }
 const mail=`<svg class="doodle mail" viewBox="0 0 226 162" aria-hidden="true">
 <path d="M12 79L78 30Q87 23 96 30L160 79V147H12Z" fill="#5717bd"/>
 <g class="letter"><use href="#note" x="46" y="14"/>${hand(137,39,'M149 49C160 86 192 85 188 48Q186 18 218 20')}</g>
 <path d="M12 75L86 119L160 75V143Q160 154 149 154H23Q12 154 12 143Z" fill="url(#violet)"/>
 <path d="M14 150L77 104Q86 98 95 104L158 150Q157 155 147 155H24Q16 155 14 150" fill="url(#mint)"/>
 <use href="#flecks" x="24" y="47"/></svg>`
 return {defs,review,folder,mail}
})()
