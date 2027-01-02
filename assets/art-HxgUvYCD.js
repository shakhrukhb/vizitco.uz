var e=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),t=e=>{let t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid slice">`+e+`</svg>`;return`url("data:image/svg+xml,`+encodeURIComponent(t)+`") center / cover`},n=t(`
  <defs>
    <linearGradient id="thread">
      <stop stop-color="#b2fff5" stop-opacity="0"/>
      <stop offset=".4" stop-color="#7aefff" stop-opacity=".32"/>
      <stop offset=".78" stop-color="#8affec"/>
      <stop offset="1" stop-color="#4bc9fc" stop-opacity=".46"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#thread)" stroke-width="1.25">
    ${e(62,e=>`<path d="M 40 ${140+e*4} C ${320-e*2} ${-120+e*8}, ${420+e*4} ${540-e*6}, 770 ${12+e*4}"/>`)}
  </g>
  <g fill="none" stroke="url(#thread)" opacity=".44">
    ${e(46,e=>`<path d="M 180 ${390+e*2} Q 410 ${395-e*3} 555 200 T 790 ${110-e*6}"/>`)}
  </g>`),r=t(`
  <circle cx="558" cy="162" r="100" fill="#d97c4b"/>
  <path d="M380 400V259a120 120 0 1 1 240 0v141" fill="#bd522e"/>
  <path d="M495 400v-80a205 205 0 0 1 205-205v285" fill="#263f38"/>
  <g fill="none" stroke="#fff2c8" stroke-width="1.8">
    ${e(14,e=>`<path d="M${383+e*9} 410v-82a${330-e*9} ${330-e*9} 0 0 1 330 -${330-e*9}"/>`)}
  </g>`),i=t(`
  <defs><linearGradient id="silk" x1="0" x2="1" y1=".7" y2=".2">
    <stop stop-color="#875aff" stop-opacity="0"/><stop offset=".55" stop-color="#da86ff" stop-opacity=".72"/>
    <stop offset="1" stop-color="#80e9ff" stop-opacity=".94"/>
  </linearGradient></defs>
  ${e(6,e=>`<path d="M${-60+48*e} 420 Q520 400 ${380+e*64} -80 H770 V${e*61} Q480 395 100 440" fill="url(#silk)" opacity=".66"/>`)}`),a=t(`
  <defs><linearGradient id="metal" x1="0" x2=".85" y1="0" y2="1">
    <stop stop-color="#ffe4af"/><stop offset=".34" stop-color="#aa8659"/>
    <stop offset=".6" stop-color="#ffe1a2"/><stop offset="1" stop-color="#7d602a" stop-opacity=".2"/>
  </linearGradient></defs>
  <g fill="none" stroke="url(#metal)" stroke-width="1.6" transform="rotate(32,580,210)">
    ${e(30,e=>`<rect x="${377+e*7}" y="${-55+e*3}" width="${400-e*8}" height="570" rx="${199-e*4}"/>`)}
  </g>`),o=t(`
  <g transform="rotate(28,535,210)">
    ${e(9,e=>`<path d="M540 ${83+e*50} q${-60-e*8} 0 ${-85-e*11} -96 q${58+e*12} 1 ${85+e*11} 96" fill="#e7ff94" opacity="${.62-e*.059}"/>
      <path d="M550 ${83+e*50} q${60+e*8} 0 ${85+e*11} -96 q${-58-e*12} 1 ${-85-e*11} 96" fill="#cdfaba" opacity="${.65-e*.065}"/>`)}
  </g>`),s=t(`
  <circle cx="516" cy="161" r="113" fill="#ffe9b0"/>
  <path d="M120 410Q387 101 517 173T760 83V410" fill="#e66836"/>
  <path d="M240 410Q300 319 464 258T730 234V410" fill="#b6362b"/>
  <path d="M380 410Q590 352 726 190V410" fill="#7e2027"/>`),c=t(`
  <circle cx="553" cy="123" r="60" fill="#d8fff2" opacity=".85"/>
  <path d="M150 400L410 136L464 200L544 146L700 278V400" fill="#87d3c6" opacity=".64"/>
  <path d="M330 400L535 215L587 240L700 121V400" fill="#498877"/>
  <path d="M260 400L432 238L510 266L582 218L700 301V400" fill="#204a49"/>
  <path d="M387 400L571 328L700 225V400" fill="#062f31"/>`),l=t(`
  ${e(14,e=>`<ellipse cx="557" cy="104" rx="47" ry="116" transform="rotate(${e*360/14},557,212)" fill="#fbb4d0" fill-opacity=".31" stroke="#ffdeec" stroke-opacity=".58" stroke-width="1.25"/>`)}
  <circle cx="557" cy="212" r="46" fill="#ffd990"/>`),u={wave:n,sand:r,aurora:i,onyx:a,moss:o,ember:s,pine:c,bloom:l,horizon:c,midnight:a,garden:o,rosewater:l,tide:t(`
  <g fill="none" stroke="#bafffc" stroke-opacity=".6" stroke-width="1.1">
    ${e(42,e=>`<ellipse cx="354" cy="93" rx="${48+e*3}" ry="${22+e*1.8}" transform="rotate(${e*3} 354 93)"/>`)}
  </g>`)},d=[n,``,a,o,``,l,c,i];function f(e,t,n){let r=e?.toLowerCase().split(` · `)[0];return r===`ember`&&t.includes(`#F2B84B`)||r===`bloom`&&t.includes(`#D9B8C4`)?!1:n}function p(e,t){if(!e)return t;let n=e.toLowerCase().split(` · `)[0],r=n===`wave`&&t.includes(`#1D93B5`)?`radial-gradient(ellipse at 94% 80%, #00a799, transparent 62%),linear-gradient(125deg,#063b50,#061d37 56%,#085a82)`:n===`ember`&&t.includes(`#F2B84B`)?`linear-gradient(110deg,#85211b,#eb6331 74%,#ff9955)`:n===`moss`&&t.includes(`#7E9C6B`)?`linear-gradient(125deg,#203c2a,#588556)`:n===`bloom`&&t.includes(`#D9B8C4`)?`linear-gradient(125deg,#552441,#a64379)`:t,i=u[n]??d[Array.from(n).reduce((e,t)=>e+t.charCodeAt(0),0)%d.length];return i?i+`, `+r:r}export{p as n,f as t};