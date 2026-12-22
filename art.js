function vehicle(i){
let repeat=(n,x,y,dx,dy,shape)=>Array.from({length:n},(_,k)=>'<g transform="translate('+(x+dx*k)+' '+(y+dy*k)+')">'+shape+'</g>').join('')
let wheel='<circle r="52" stroke="#131d32" stroke-width="8" stroke-dasharray="12 3" fill="url(#rubber)"/><circle r="43" fill="none" stroke="#46516a"/><circle r="31" fill="url(#metal)" stroke="#121b2c" stroke-width="4"/><circle r="23" fill="#798699"/><circle r="13" fill="url(#paint)"/>'+Array.from({length:8},(_,j)=>'<circle transform="rotate('+45*j+')" cy="19" r="2.6" fill="#202c43"/>').join('')
let logo='<image href="/logo.svg" width="93" height="22"/>'
let cab='<path d="M0 0h100l24 28 17 106H0Z" fill="#1c2b43"/><path d="M8 9h52v94H8zm60 0h27l21 24 8 68H68Z" fill="url(#glass)"/><path d="M11 96V57h17l12 29h26v12zm87 2 9-30 6 1-3 28" fill="#1a2941"/><path d="M12 12h40L12 57zm61 0h20l8 9-28 34" fill="#fff" opacity=".27"/><path d="M-5 0v-7h112l7 7" fill="#e1e9f4" stroke="#27334d" stroke-width="3"/><rect x="14" y="-19" width="15" height="11" rx="3" fill="#ff7116"/><path d="M63 4v121h67M16 111h19" fill="none" stroke="#8495a8" stroke-width="3"/>'
let pins=(coords)=>coords.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" stroke="#24304b" stroke-width="4" fill="url(#metal)"/>').join('')
let parts=[
`<rect x="86" y="221" width="300" height="76" rx="38" fill="url(#rubber)" stroke="#15213a" stroke-dasharray="10 3" stroke-width="9"/><rect x="104" y="237" width="264" height="44" rx="22" fill="#101a30" stroke="#57647c" stroke-width="4"/>${repeat(7,128,259,36,0,'<circle r="16" fill="url(#metal)"/><circle r="11" fill="#334058"/><circle r="4" fill="#99a9b9"/>')}
<path d="M338 247l92 25 13-27 21 51h-44l2-11-90-19" fill="url(#rubber)"/>
<rect x="156" y="192" width="153" height="35" rx="7" fill="#2b384d"/>
<g transform="translate(181 55)">${cab}</g>
<path d="M54 142Q54 127 80 127H190V184H308L336 166 345 210H66Q54 207 54 192Z" fill="url(#paint)"/>
<path d="M55 177H190V191H334L341 207H63Z" fill="url(#blue)"/>
${repeat(6,72,136,9,0,'<path d="M0 0l-4 12" stroke="#364059" stroke-width="4"/>')}
<g transform="translate(73 151)">${logo}</g>
<path d="M308 172L401 43 518 76" fill="none" stroke="#1b2b47" stroke-width="9"/>
<path d="M303 176L393 34Q401 21 422 29L548 68 538 95 416 69 341 202Z" fill="url(#blue)"/>
<path d="M321 164L405 42 537 79" fill="none" stroke="#536ce0" stroke-width="4"/>
<path d="M308 188l67-86" stroke="#172442" stroke-width="14"/><path d="M308 188l67-86" stroke="#bfceda" stroke-width="7"/><path d="M308 188l38-49" stroke="#f84b18" stroke-width="12"/>
<path d="M433 27l92 26" stroke="#26364a" stroke-width="11"/><path d="M491 43l55 15" stroke="#93a5b8" stroke-width="7"/>
<path d="M523 55l31-5 45 191-20 1-51-154Z" fill="url(#orange)"/><path d="M558 86l43 139" stroke="#25314c" stroke-width="9"/><path d="M584 169l15 49" stroke="#c1ccdf" stroke-width="5"/>
<path d="M576 231l30-6q36 70-18 74h-79l-9-9 58-19Z" fill="url(#rubber)"/><path d="M524 289l49-17 16-28 15-3" stroke="#6b7891" stroke-width="4" fill="none"/>
${pins([[323,182],[412,46],[540,75],[589,239]])}`,
`<path d="M96 191L510 182 547 225 514 265H121L83 228Z" fill="#17233b"/>
<path d="M138 148L556 82 562 111 183 206Z" fill="url(#blue)"/>
<path d="M119 126L452 70 463 121 152 183Z" fill="url(#paint)" stroke="#abb8ce" stroke-width="2"/>
<path d="M442 72l18-4 10 51-18 4Z" fill="#fc4b17"/>
<g transform="translate(321 99) rotate(-10)">${logo}</g>
<path d="M537 69h28l27 167h-22Z" fill="url(#rubber)"/><path d="M574 141h11v91h101l-12 6H574Z" fill="#303f56"/><path d="M553 149v71h105" stroke="#596680" stroke-width="6" fill="none"/>
<g transform="translate(161 73) scale(.96)">${cab}</g>
<path d="M54 170l19-30h85v56h148l46-43h130l46 47-10 37H64Z" fill="url(#blue)"/>
<path d="M57 183h96v16h164l34-29h128l19 20H368l-35 33H61Z" fill="url(#orange)"/>
${repeat(7,81,151,9,0,'<path d="M0 0l-5 17" stroke="#121d3c" stroke-width="5"/>')}
<path d="M82 220q54-105 146 0m128 0q68-105 147 0" fill="#182641" stroke="#313e53" stroke-width="12"/>
${repeat(2,155,246,279,0,wheel)}${repeat(2,241,222,0,17,'<rect width="91" height="8" rx="2" fill="url(#metal)"/>')}`,
`<g transform="translate(10 0)">
<rect x="161" y="199" width="353" height="83" rx="10" fill="url(#blue)"/><rect x="177" y="208" width="322" height="52" rx="5" fill="url(#paint)"/>
<g transform="translate(287 225)">${logo}</g>
${repeat(2,219,269,234,0,'<g transform="scale(.6)">'+wheel+'</g>')}
${repeat(2,0,0,0,55,'<path d="M202 91L469 146" stroke="#192e75" stroke-width="19"/><path d="M469 91L202 146" stroke="#435bc1" stroke-width="19"/><path d="M464 86L200 141" stroke="#6781e0" stroke-width="3"/>'+pins([[335,118],[202,92],[469,92]]))}
<rect x="146" y="69" width="383" height="24" rx="3" fill="url(#orange)"/>
<path d="M153 69V11H520V69M155 40H519M251 11V69M348 11V69M446 11V69" stroke="#fa4b18" stroke-width="7" fill="none"/>
<rect x="456" y="19" width="50" height="20" rx="3" fill="#273553"/>
${repeat(6,193,78,56,0,'<rect width="25" height="7" fill="#fff"/>')}</g>`]
return `<svg viewBox="0 0 700 330" role="img" aria-label="Illustrazione del mezzo Titocci"><defs>${Object.entries({blue:['#536ad6','#293caa','#152868'],orange:['#ff8b38','#ff4b13','#c63408'],rubber:['#445069','#202c40','#10192b'],metal:['#ecf2f7','#96a7bf','#51617b'],paint:['#fff','#f6f9ff','#a8b7ca'],glass:['#b8e3fc','#688fb4','#2e4a68']}).map(([id,c])=>'<linearGradient id="'+id+'" x2="0" y2="1">'+c.map((col,j)=>'<stop offset="'+j/2+'" stop-color="'+col+'"/>').join('')+'</linearGradient>').join('')}<filter id="blur"><feGaussianBlur stdDeviation="6"/></filter></defs><ellipse cx="350" cy="301" rx="${i===2?205:300}" ry="9" filter="url(#blur)" fill="#11234f" opacity=".24"/>${parts[i]}</svg>`
}
