const svg=(bg,i,w=1200,h=900)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg?`<rect width="${w}" height="${h}" fill="${bg}"/>`:''}${i}</svg>`;
const at=(s,x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const txt=(x,y,s,f,z,o='text-anchor="middle"')=>`<text x="${x}" y="${y}" fill="${f}" font-size="${z}" font-weight="900" font-family="Arial Black,Arial,sans-serif" ${o}>${s}</text>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const pat=(id,w,h,i,r=0)=>`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" patternTransform="rotate(${r})">${i}</pattern>`;
const anim=(a,v,d,b=0)=>`<animate attributeName="${a}" values="${v}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>`;
const spin=(s,d,r=360)=>`<g>${s}<animateTransform attributeName="transform" type="rotate" from="0" to="${r}" dur="${d}s" repeatCount="indefinite"/></g>`;

/* Maré Alta */
const escamas=()=>{const c=['#0a4f5c','#ff7f50','#f7ecd4','#19a7a0'];
  return svg('#0a4f5c',rep(11,y=>rep(8,x=>at([90,68,46,24].map((r,i)=>`<circle r="${r}" fill="${c[(i+(y%3))%4]}"/>`).join(''),x*180+(y%2?90:0),y*90+20))))};
const pranchas=()=>{const b=['#e63946','#fff','#1d4ed8','#12b5a6','#ff8fab'], d=[
  '<path d="M-90-60H90V-20H-90zM-90 0H90V20H-90z" fill="#fff"/>','<path d="M-8-400H8V400H-8z" fill="#e63946"/><circle r="52" fill="#1d4ed8"/>',
  rep(9,i=>`<path d="M-90 ${-330+i*80}l90 50 90-50v26l-90 50-90-50z" fill="#ffd23f"/>`),rep(40,i=>`<circle cx="${-75+i%5*38}" cy="${-300+Math.floor(i/5)*85}" r="11" fill="#0b2545"/>`),
  '<path d="M-90 40Q0-60 90 40V400H-90z" fill="#0b2545"/><path d="M-90 110Q0 10 90 110V160Q0 60-90 160z" fill="#fff"/>'];
  return svg('#ffd23f',`<path d="M0 640H1200V900H0z" fill="#f4a61d"/><defs><clipPath id="p"><path d="M0-370C70-260 92-110 86 40 82 200 50 310 0 350-50 310-82 200-86 40-92-110-70-260 0-370Z"/></clipPath></defs>`+b.map((c,i)=>at(`<g clip-path="url(#p)"><rect x="-100" y="-380" width="200" height="760" fill="${c}"/>${d[i]}</g>`,150+i*225,450,1,[-5,3,-2,4,-4][i])).join(''))};
const opart=()=>svg('#f5f5ff',rep(19,i=>{const y=-60+i*56,a=14+i*5;return `<path d="M-50 ${y}q150 ${-a*2} 325 0t325 0 325 0 325 0v28q-150 ${a*2}-325 0t-325 0-325 0-325 0z" fill="#1b2cff"/>`})+'<circle cx="880" cy="250" r="150" fill="#ff4d2e"/>');
const marca=()=>svg('#ffb3a1',`<defs>${pat('x',100,100,'<path d="M0 0H50V50H0zM50 50H100V100H50z" fill="#7a1230"/>')}</defs><rect width="1200" height="900" fill="url(#x)"/><rect x="150" y="150" width="900" height="600" fill="#ffe9dc"/>${at('<circle r="100" fill="#ff4d2e"/><path d="M-98 15q49-55 98 0t98 0v30q-49 55-98 0t-98 0z" fill="#ffe9dc"/>',600,370,1.45)}${txt(600,660,'Maré Alta','#7a1230',112)}`);

/* Café Trinca */
const graos=()=>{const r=rnd(7),c=['#4a1f1a','#d9481c','#fff3dc','#7b3b22'];
  return svg('#f0b23c',rep(70,i=>{const f=c[i%4];return at(`<ellipse rx="36" ry="52" fill="${f}"/><path d="M0-50q-24 50 0 100" stroke="${f==='#fff3dc'?'#d9481c':'#f0b23c'}" stroke-width="7" fill="none"/>`,60+i%10*122+r()*40-20,70+Math.floor(i/10)*128+r()*36-18,.85+r()*.4,r()*360)}))};
const pacotes=()=>svg('#ff9ec0',`<defs>${pat('a',44,44,'<rect width="22" height="44" fill="#0c6b4f"/>')}${pat('b',56,56,'<circle cx="28" cy="28" r="15" fill="#ffd84d"/>')}${pat('c',80,50,'<path d="M0 38l40-26 40 26" fill="none" stroke="#fff" stroke-width="13"/>')}</defs><path d="M0 700H1200V900H0z" fill="#d6336c"/>`+
  [['#dff5e3','a','#0c6b4f'],['#5b2be0','b','#5b2be0'],['#ff5a1f','c','#ff5a1f']].map(([f,p,t],i)=>at(`<path d="M-140-270H140L150-220V290H-150V-220z" fill="${f}"/><path d="M-140-270H140L150-220V290H-150V-220z" fill="url(#${p})"/><path d="M-150-222H150v14H-150z" opacity=".25"/><rect x="-105" y="-50" width="210" height="170" fill="#fff8ea"/>${txt(0,20,'Trinca',t,46)}${txt(0,85,['Um','Dois','Três'][i],t,42)}`,220+i*380,470)).join(''));
const mesa=()=>svg('#fff',`<defs>${pat('g',120,120,'<path d="M0 0H60V120H0z" fill="#d62828" opacity=".55"/><path d="M0 0H120V60H0z" fill="#d62828" opacity=".55"/>')}</defs><rect width="1200" height="900" fill="url(#g)"/><circle cx="615" cy="470" r="330" opacity=".25"/><circle cx="600" cy="450" r="330" fill="#fff"/><circle cx="600" cy="450" r="290" fill="#a8dadc"/><circle cx="600" cy="450" r="215" fill="#fff"/><rect x="780" y="415" width="170" height="70" rx="35" fill="#fff"/><circle cx="600" cy="450" r="185" fill="#3b1a12"/><circle cx="600" cy="450" r="160" fill="#c98a4b"/><path d="M600 570C470 470 500 350 600 405 700 350 730 470 600 570Z" fill="#fbeed8"/>`);
const letreiro=()=>svg('#2a120d',['#ff7a00','#fff3dc','#8ecae6','#e5383b','#ffca3a'].map((c,i)=>txt(600,176+i*176,'TRINCA',c,206,'text-anchor="middle" textLength="1140" lengthAdjust="spacingAndGlyphs"')).join(''));

/* Festival Eco */
const raios=()=>svg('#d7f23f',`<g transform="translate(600 900)">${rep(18,i=>`<path d="M0 0L-105-1200H105z" fill="#ff2e93" transform="rotate(${-90+i*10.6})" ${i%2?'opacity="0"':''}/>`)}${[430,350,270,190,110].map((r,i)=>`<circle r="${r}" fill="${['#111','#d7f23f','#ff2e93','#fff','#111'][i]}"/>`).join('')}</g>`);
const truchet=()=>{const r=rnd(23);return svg('#fff',rep(108,i=>{const c=r()<.14;return `<g transform="translate(${i%12*100+50} ${Math.floor(i/12)*100+50}) rotate(${r()<.5?0:90})"><rect x="-50.5" y="-50.5" width="101" height="101" fill="${c?'#ff5a1f':'#fff'}"/><path d="M0-50A50 50 0 0 1-50 0M50 0A50 50 0 0 0 0 50" fill="none" stroke="#111" stroke-width="34"/></g>`}))};
const cartaz=()=>svg('#00c2a8',`<g transform="rotate(-9 600 450)">${['#3a0ca3','#ffbe0b','#fb5607','#fff','#3a0ca3','#ff006e'].map((c,i)=>`<rect x="${-120+(i%2)*170}" y="${60+i*132}" width="1240" height="108" rx="54" fill="${c}"/>${txt(i%2?640:460,144+i*132,['ECO ECO ECO','som ao vivo','três palcos','ECO','dia e noite','FESTIVAL'][i],['#ffbe0b','#3a0ca3','#fff','#fb5607','#00c2a8','#fff'][i],80)}`).join('')}</g>`);
const reticula=()=>svg('#ffe600',rep(17,y=>rep(23,x=>{const d=Math.hypot(x*54-420,y*56-380);return `<circle cx="${x*54+6}" cy="${y*56+4}" r="${Math.max(3,31-d/24).toFixed(1)}" fill="#0047ff"/>`}))+txt(1140,840,'ECO','#0047ff',170,'text-anchor="end"'));

/* Jardim Norte */
const fl=f=>`<path d="M0 130C-20 60-90 70-95 20-60 30-40 20-30 5-80 0-95-40-85-75-55-50-35-50-22-60-55-85-50-125-25-145-15-110-5-105 0-160 5-105 15-110 25-145 50-125 55-85 22-60 35-50 55-50 85-75 95-40 80 0 30 5 40 20 60 30 95 20 90 70 20 60 0 130Z" fill="${f}"/>`;
const recortes=()=>svg('#fff7ec',[['#f3b9c6','#c1121f'],['#1f7a4d','#f7e27c'],['#f4a300','#143d8f'],['#143d8f','#ffb8d2'],['#ff6b4a','#fff7ec'],['#cfe8b4','#0f4d33']].map(([g,f],i)=>`<g transform="translate(${20+i%3*393} ${20+(i>2)*435})"><rect width="374" height="425" fill="${g}"/>${at(fl(f),187,215,1.25,[-12,8,30,160,-25,14][i])}</g>`).join(''));
const vasos=()=>svg('#d8c4ff',`<path d="M0 415H1200v26H0zM0 830H1200v26H0z" fill="#5a189a"/>`+[['#ff6b35',0],['#fff',1],['#ffd60a',2],['#0077b6',2],['#ff6b35',1],['#fff',0]].map(([c,t],i)=>at([
  rep(7,k=>`<path d="M0 0Q-26-110 0-210 26-110 0 0Z" fill="${k%2?'#2d8a4e':'#13592f'}" transform="rotate(${-54+k*18})"/>`),
  `<rect x="-38" y="-200" width="76" height="210" rx="38" fill="#2a9d5c"/><path d="M-38-90h-40v-60M38-60h42v-70" fill="none" stroke="#2a9d5c" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-205" r="20" fill="#ff4d8d"/>`,
  rep(5,k=>`<path d="M0 0V${-120-k%2*50}" stroke="#13592f" stroke-width="8" transform="rotate(${-40+k*20})"/>`)+rep(5,k=>`<g transform="rotate(${-40+k*20}) translate(0 ${-130-k%2*50})"><circle r="32" fill="#ff4d8d"/><circle r="12" fill="#ffd60a"/></g>`)][t]+`<path d="M-85-6H85L62 125H-62z" fill="${c}"/><path d="M-95-22H95V14H-95z" fill="${c}"/><path d="M-85 14H85l-2 12H-83z" opacity=".18"/>`,220+i%3*380,290+(i>2)*415)).join(''));
const petalas=()=>{const r=rnd(5),c=['#0f5132','#ffafcc','#ff5400','#f1faee','#7bd389'];
  return svg('#f1faee',rep(48,i=>{const a=Math.floor(r()*5),b=(a+1+Math.floor(r()*4))%5;return `<g transform="translate(${i%8*150+75} ${Math.floor(i/8)*150+75}) rotate(${Math.floor(r()*4)*90})"><rect x="-75.5" y="-75.5" width="151" height="151" fill="${c[a]}"/>${[`<path d="M-75-75A150 150 0 0 1 75 75 150 150 0 0 1-75-75Z" fill="${c[b]}"/>`,`<path d="M-75-75H75A150 150 0 0 1-75 75Z" fill="${c[b]}"/>`,`<circle r="52" fill="${c[b]}"/>`][Math.floor(r()*3)]}</g>`}))};
const ramos=()=>svg('#0b2b20',rep(9,x=>at(`<path d="M0 0V-960" stroke="#e9d8a6" stroke-width="4"/>`+rep(13,k=>`<path d="M0 ${-40-k*72}q${k%2?58:-58}-8 ${k%2?66:-66}-70 ${k%2?-58:58} 8 ${k%2?-66:66} 70" fill="${k%4===x%4?'#ee9b00':'none'}" stroke="#e9d8a6" stroke-width="4"/>`),75+x*132,930-(x%2)*36)));

/* Órbita */
const orbita=()=>svg('#1b1f6b',at(`<circle r="70" fill="#ff7a3d"/>${[150,240,330].map((r,i)=>`<circle r="${r}" fill="none" stroke="#cfe0ff" stroke-width="3" opacity=".4"/>`+spin(`<circle cx="${r}" r="${34-i*7}" fill="${i%2?'#ff7a3d':'#cfe0ff'}"/>`,4+i*3,i%2?-360:360)).join('')}`,600,450));
const moire=()=>{const a=f=>rep(17,i=>`<circle r="${20+i*34}" fill="none" stroke="${f}" stroke-width="13"/>`);
  return svg('#fff0f5',[['#e0004d',420],['#111',780]].map(([f,x],i)=>`<g transform="translate(${x} 450)"><g>${a(f)}<animateTransform attributeName="transform" type="translate" values="0 0;${i?-190:190} ${i?50:-50};0 0" dur="9s" repeatCount="indefinite"/></g></g>`).join(''))};
const cubos=()=>svg('#0b3d2e',rep(7,y=>rep(8,x=>at(`<path d="M0-88L76-44 0 0-76-44z" fill="#c6ff3d">${(x+y)%3?'':anim('fill','#c6ff3d;#ff4fd8;#c6ff3d',4,-(x*.4+y*.3))}</path><path d="M-76-44L0 0V88L-76 44z" fill="#19b36b"/><path d="M76-44L0 0V88L76 44z" fill="#0f7a4a"/>`,x*156+(y%2?78:0),y*134+50))));
const fases=()=>svg('#ff8c61',rep(15,i=>{const x=i%5,y=Math.floor(i/5),d=6+y;return `<g transform="translate(${120+x*240} ${160+y*290})"><clipPath id="f${i}"><circle r="96"/></clipPath><circle r="96" fill="#fff1c9"/><g clip-path="url(#f${i})"><circle r="98" fill="#5a1846">${anim('cx','-200;200',d,-(x*d/5))}</circle></g></g>`}));

/* Pulso */
const barras=()=>svg('#e8402f',rep(15,i=>`<rect x="${165+i*60}" y="250" width="34" height="400" rx="17" fill="${i%3?'#ffd9c7':'#1a0a2e'}">${anim('height','60;400;60',1.8,-i*.17)}${anim('y','420;250;420',1.8,-i*.17)}</rect>`));
const ondas=()=>svg('#08080f',rep(12,i=>`<path d="M0 ${120+i*60}Q150 ${20+i*60} 300 ${120+i*60}T600 ${120+i*60} 900 ${120+i*60} 1200 ${120+i*60}" fill="none" stroke="hsl(${160+i*16} 95% 60%)" stroke-width="10">${anim('d',[100,-100,100].map(a=>`M0 ${120+i*60}Q150 ${120-a+i*60} 300 ${120+i*60}T600 ${120+i*60} 900 ${120+i*60} 1200 ${120+i*60}`).join(';'),4,-i*.3)}</path>`));
const malha=()=>svg('#ffe45e',rep(48,i=>`<g transform="translate(${i%8*150+75} ${Math.floor(i/8)*150+75}) rotate(45)"><rect x="-45" y="-45" width="90" height="90" fill="${['#5a189a','#ff5d8f','#00a6a6'][(i+Math.floor(i/8))%3]}"><animateTransform attributeName="transform" type="scale" values=".25;1.1;.25" dur="3s" begin="${-(i%8+Math.floor(i/8))*.22}s" repeatCount="indefinite"/></rect></g>`));
const eco=()=>svg('#a7e8ff',`<g transform="translate(600 450)">${rep(6,i=>`<rect x="-600" y="-450" width="1200" height="900" rx="60" fill="none" stroke="${i%2?'#ff3d00':'#00308f'}" stroke-width="44"><animateTransform attributeName="transform" type="scale" values="0;1.3" dur="6s" begin="${-i}s" repeatCount="indefinite"/></rect>`)}</g>`);

/* Dunas */
const grad=(id,...c)=>`<linearGradient id="${id}" x2="0" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
const dunas=()=>svg('',`<defs>${grad('g','#5b2a6e','#ff9a5a')}</defs><rect width="1200" height="900" fill="url(#g)"/><circle cx="820" cy="330" r="95" fill="#ffe9b8"/><path d="M0 560Q350 380 700 560T1200 500V900H0Z" fill="#c4553d"/><path d="M0 700Q300 520 640 690T1200 620V900H0Z" fill="#8c2f39"/><path d="M0 820Q500 650 1200 800V900H0Z" fill="#461220"/>`);
const serra=()=>{const r=rnd(11);return svg('',`<defs>${grad('g','#e8f6f3','#b7e0dc')}</defs><rect width="1200" height="900" fill="url(#g)"/>`+['#a3d1cf','#74b3b5','#43898f','#1f5f69','#0b3a45'].map((c,k)=>`<path d="M0 900V${300+k*110}${rep(12,i=>`L${(i+.5)*100} ${(k*115+(i%2?330:230)+r()*70).toFixed()}`)}L1200 ${320+k*110}V900z" fill="${c}"/>`).join('')+rep(26,i=>`<path d="M${i*48} 900l28-${110+(i*37)%70} 28 ${110+(i*37)%70}z" fill="#052029"/>`))};
const luar=()=>{const r=rnd(3);return svg('#0a1045',rep(60,()=>`<circle cx="${(r()*1200).toFixed()}" cy="${(r()*430).toFixed()}" r="${(1+r()*3).toFixed(1)}" fill="#fff"/>`)+`<circle cx="600" cy="270" r="140" fill="#fdf6d8"/><path d="M0 480H1200V900H0z" fill="#123a8c"/>`+rep(13,i=>{const w=330-i*17+(i%3)*60;return `<rect x="${600-w/2}" y="${498+i*30}" width="${w}" height="13" rx="6" fill="#fdf6d8" opacity="${(.95-i*.05).toFixed(2)}"/>`})+'<path d="M0 480Q160 380 330 480z" fill="#050824"/>')};
const cactos=()=>{const c=(f)=>`<path d="M0 0V-300M0-110H-85V-200M0-150H85V-250" fill="none" stroke="${f}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg('#ffc6d9',`<circle cx="300" cy="260" r="150" fill="#fff04d"/><path d="M0 560H1200V900H0z" fill="#ff7b54"/><path d="M620 560V330H700V270H1000V360H1080V560z" fill="#e0457b"/><path d="M0 740Q600 640 1200 760V900H0z" fill="#ffb26b"/>${at(c('#0f8b6d'),420,800,1.35)}${at(c('#0b6e56'),900,740,.75)}${at(c('#0f8b6d'),130,720,.6)}`)};

/* Cidade Acesa */
const cidade=()=>svg('#2f3a75','<circle cx="260" cy="200" r="70" fill="#ffd36b"/>'+rep(10,i=>{const h=260+(i*137)%380;return `<g transform="translate(${i*120} ${900-h})"><rect width="112" height="${h}" fill="#141a38"/>${rep(Math.floor(h/55)*3,k=>(k*7+i*5)%4?`<rect x="${16+k%3*30}" y="${20+Math.floor(k/3)*50}" width="18" height="26" fill="#ffd36b" opacity="${(k+i)%3?.85:.3}"/>`:'')}</g>`}));
const fachada=()=>svg('#ffc531',rep(15,i=>{const c=['#0081a7','#f07167','#fff','#2b9348'][(i*3+Math.floor(i/5))%4];return `<g transform="translate(${55+i%5*230} ${45+Math.floor(i/5)*290})"><rect x="44" width="86" height="200" fill="#3d2645"/><path d="M44 110L130 40V0H44z" fill="#fff" opacity=".16"/><rect width="44" height="200" fill="${c}"/><rect x="130" width="44" height="200" fill="${c}"/>${rep(9,k=>`<path d="M6 ${16+k*21}H38M136 ${16+k*21}H168" stroke="#000" opacity=".22" stroke-width="5"/>`)}<rect x="-10" y="200" width="194" height="16" fill="#fff"/>${i%4===1?rep(6,k=>`<circle cx="${12+k*30}" cy="190" r="19" fill="${k%2?'#e63946':'#2b9348'}"/>`):''}</g>`}));
const bokeh=()=>{const r=rnd(91),c=['#ff3d5a','#ffb000','#00e0c6','#ff6bd6','#fff2b0'];return svg('#14051f',rep(75,i=>`<circle cx="${(r()*1200).toFixed()}" cy="${(150+r()*620).toFixed()}" r="${(18+r()*70).toFixed()}" fill="${c[i%5]}" opacity="${(.2+r()*.5).toFixed(2)}"/>`)+rep(45,()=>{const x=r()*1250,y=r()*850;return `<path d="M${x.toFixed()} ${y.toFixed()}l-14 70" stroke="#fff" stroke-width="3" opacity=".35"/>`}))};
const arcos=()=>svg('#f4b8a8',[['#e07a5f','#3d405b'],['#fbe3d3','#81b29a'],['#c8553d','#f2cc8f']].map(([w,d],i)=>`<g transform="translate(${i*400} 0)"><rect width="401" height="900" fill="${w}"/><path d="M70 900V340A130 130 0 0 1 330 340V900z" fill="${d}"/><path d="M70 900V340A130 130 0 0 1 200 210V900z" opacity=".16"/>${rep(6,k=>`<path d="M${k*66} ${900-k*52}H401V${848-k*52}H${k*66}z" fill="${w}"/><path d="M${k*66} ${848-k*52}H401v9H${k*66}z" fill="#fff" opacity=".5"/>`)}</g>`).join(''));

const mono=c=>`<g fill="none" stroke="${c}" stroke-width="26"><path d="M30 12V180H185"/><circle cx="122" cy="82" r="50"/></g>`;
const LOGO=svg('',mono('#fff')+txt(225,100,'Letícia','#fff',92,'textLength="380" lengthAdjust="spacingAndGlyphs"')+txt(225,175,'ORLANDO','#fff',56,'textLength="380" lengthAdjust="spacingAndGlyphs"'),620,200);
const ICON=svg('',`<rect width="200" height="200" rx="40" fill="#ff7a3d"/>${at(mono('#2b1736'),24,24,.76)}`,200,200);
const BANNER=svg('#ff7a3d',`<circle cx="1330" cy="430" r="330" fill="none" stroke="#2b1736" stroke-width="170"/><path d="M760-50V960H1970" fill="none" stroke="#f6d9ff" stroke-width="170"/><circle cx="330" cy="260" r="170" fill="#7b3fe4"/><path d="M0 700q120-120 240 0t240 0 240 0" fill="none" stroke="#2b1736" stroke-width="46"/>${rep(35,i=>`<circle cx="${1560+i%7*50}" cy="${90+Math.floor(i/7)*50}" r="9" fill="#fff"/>`)}`,1920,1080);

const DEMO=[
  {n:'Maré Alta',page:'graphic-design',color:'#0a4f5c',old:'#0d4a52',category:'Identidade visual',description:'Marca para uma escola de surfe fictícia, inspirada no movimento das ondas.',imgs:[escamas,pranchas,opart,marca]},
  {n:'Café Trinca',page:'graphic-design',color:'#f0b23c',old:'#4a1f1a',category:'Marca e embalagem',description:'Três grãos, três origens: identidade para uma cafeteria fictícia.',imgs:[pacotes,graos,mesa,letreiro]},
  {n:'Festival Eco',page:'graphic-design',color:'#d7f23f',old:'#3a1d6e',category:'Cartazes',description:'Sistema visual para um festival de música fictício.',imgs:[raios,truchet,cartaz,reticula]},
  {n:'Jardim Norte',page:'graphic-design',color:'#f3b9c6',old:'#1d4a2e',category:'Identidade visual',description:'Marca para uma loja de plantas fictícia.',imgs:[recortes,vasos,petalas,ramos]},
  {n:'Órbita',page:'motion-graphics',color:'#1b1f6b',old:'#16205c',category:'Vinheta',description:'Estudo de vinheta em loop.',imgs:[cubos,orbita,moire,fases]},
  {n:'Pulso',page:'motion-graphics',color:'#e8402f',old:'#5c1238',category:'Animação de marca',description:'Barras que reagem ao ritmo.',imgs:[barras,ondas,malha,eco]},
  {n:'Dunas',page:'photography',color:'#c9e4e1',old:'#6b2a1c',category:'Paisagem',description:'Ilustrações provisórias. Substitua por fotos.',imgs:[dunas,serra,luar,cactos]},
  {n:'Cidade Acesa',page:'photography',color:'#2a1236',old:'#1c2347',category:'Urbano',description:'Ilustrações provisórias. Substitua por fotos.',imgs:[fachada,cidade,bokeh,arcos]}
];

/* Se a demonstração já existe, troca só as imagens fictícias (.svg) dela. Fotos, vídeos, textos e configurações ficam como estão. */
A.demo=async()=>{
  const send=(s,n)=>up(new File([s],n+'.svg',{type:'image/svg+xml'})), isSvg=u=>/\.svg(\?|$)/i.test(u||'');
  const names={'graphic-design':'Graphic Design','motion-graphics':'Motion Graphics',photography:'Photography'}, id={};
  const pages=ok(await SB.from('pages').select('id,slug')), works=ok(await SB.from('works').select('*,media(*)'));
  const find=w=>works.find(x=>x.title===w.n&&x.page_id===pages.find(p=>p.slug===w.page)?.id);
  if(DEMO.some(find)){
    if(!confirm('Trocar as imagens dos trabalhos fictícios pelas novas? Fotos, vídeos e textos não mudam.'))return;
    for(const w of DEMO){
      const r=find(w); if(!r)continue;
      const old=r.media.filter(m=>m.kind==='image'&&isSvg(m.url)), dead=old.map(m=>m.url), ch={};
      if(isSvg(r.cover)){ch.cover=await send(w.imgs[0](),'capa');dead.push(r.cover)}
      if(r.color===w.old)ch.color=w.color;
      if(old.length){
        const urls=[]; for(const f of w.imgs)urls.push(await send(f(),'trabalho'));
        ok(await SB.from('media').insert(urls.map((url,pos)=>({work_id:r.id,url,kind:'image',pos}))));
        ok(await SB.from('media').delete().in('id',old.map(m=>m.id)));
      }
      if(Object.keys(ch).length)ok(await SB.from('works').update(ch).eq('id',r.id));
      await rm(dead);
    }
    return toast('Imagens trocadas');
  }
  if(!confirm('Carregar os trabalhos fictícios e substituir nome, logo, banner e textos do site?'))return;
  for(const [k,t] of Object.entries(names))
    id[k]=pages.find(p=>p.slug===k)?.id||ok(await SB.from('pages').insert({title:t,slug:k,pos:9}).select().single()).id;
  for(const [i,w] of DEMO.entries()){
    const urls=[]; for(const f of w.imgs)urls.push(await send(f(),'trabalho'));
    const r=ok(await SB.from('works').insert({page_id:id[w.page],title:w.n,category:w.category,description:w.description,color:w.color,cover:await send(w.imgs[0](),'capa'),pos:i,featured:[0,2,4,6].includes(i),visible:true}).select().single());
    ok(await SB.from('media').insert(urls.map((url,pos)=>({work_id:r.id,url,kind:'image',pos}))));
  }
  const cur=ok(await SB.from('settings').select('data').single()).data;
  ok(await SB.from('settings').update({data:{...cur,name:'Letícia Orlando',bg:'#2b1736',headline:'Marcas com cor, forma e movimento',
    logo:await send(LOGO,'logo'),favicon:await send(ICON,'icone'),banner:await send(BANNER,'banner'),
    contact_title:'Vamos criar juntos?',contact_text:'Conte sobre sua marca, seu prazo e sua ideia.',
    links:'GitHub | https://github.com\nLinkedIn | https://www.linkedin.com\nBehance | https://www.behance.net'}}).eq('id',1));
  toast('Demonstração carregada');
};