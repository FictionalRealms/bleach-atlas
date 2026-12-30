const d={
 eye:'M2 12 Q12 -3 22 12 Q12 27 2 12Z M15.25 12a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 1 1 6.5 0',
 hide:'M3 3l18 18M2 12q1.4-2.2 4.2-4.3M9.5 5.4Q17 4 22 12q-1.1 2-4 4M14.5 18.6Q7 20 2 12m6.8-1.8a3.6 3.6 0 0 0 5 5',
 enter:'M5 19V4h14v15M2 19h20M12 7v9m-4-4 4 4 4-4',
 search:'M20.7 20.7 16 16 M18 10.7a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0',
 list:'M3 5h2m3 0h13M3 12h2m3 0h13M3 19h2m3 0h13',
 minus:'M4 12h16',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',
 back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',
 link:'M6 18 19 5 M6 5h13v13',
 down:'m5 9 7 7 7-7',
 full:'M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7',
 small:'M10 3v7H3m18 0h-7V3m0 18v-7h7M3 14h7v7',
 route:'M5 6a2.15 2.15 0 1 0 0 .01 M19 18a2.15 2.15 0 1 0 0 .01 M5 6h11a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h7',
 info:'M21 12a9 9 0 1 0 0 .01M12 11v6M12 7v2',
 aim:'M20 12a8 8 0 1 0 0 .01M12 1v5M12 18v5M1 12h5M18 12h5M11 12h2',
 orbit:'M7 8a7 7 0 1 1-1 6M3 6v5h5M20 18a9 9 0 0 1-11 3',
 scroll:'M5.8 9a6.2 6.2 0 0 1 12.4 0v6a6.2 6.2 0 0 1-12.4 0ZM12 6v5',
 select:'m5 3 14 11-7 1-4 6z',
 wipe:'M3 15h3l3-10 3 14 3-9 2 5h4',
 door:'M3 19h18M5 19V6h14v13M3 5h18M12 7v11M8 9v6m8-6v6',
 rift:'M2 11 7 8l4 1 4-2 7 3-8 5-4-1-4 2Z',
 hell:'M4 4h16M6 6v14m12-14v14M4 10h16m-8 0V4M5 15h14',
 shadow:'M20 12a8 8 0 1 0 0 .01M12 4v16M15 6v12M18 8v8',
 pillar:'M6 15V9l6-6 6 6v6l-6 6zm6-12v18M7 9h10M7 15h10',
}
export const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${d[name]}"/></svg>`
export function icons(el=document){el.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))}
export const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
