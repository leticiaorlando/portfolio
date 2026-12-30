const svg=(bg,i,w=1200,h=900)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg?`<rect width="${w}" height="${h}" fill="${bg}"/>`:''}${i}</svg>`;
const at=(s,x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const txt=(x,y,s,f,z,o='text-anchor="middle"')=>`<text x="${x}" y="${y}" fill="${f}" font-size="${z}" font-weight="900" font-family="Arial Black,Arial,sans-serif" ${o}>${s}</text>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');

const sym={
  mare:(a,b)=>`<circle r="100" fill="${a}"/><path d="M-98 15q49-55 98 0t98 0v30q-49 55-98 0t-98 0z" fill="${b}"/>`,
  trinca:(a,b)=>[0,120,240].map(r=>`<g transform="rotate(${r})"><ellipse cy="-55" rx="38" ry="52" fill="${a}"/><path d="M0-100q-22 45 0 90" stroke="${b}" stroke-width="8" fill="none"/></g>`).join(''),
  eco:(a,b)=>rep(4,i=>`<path d="M${-100+i*25} 60a${100-i*25} ${100-i*25} 0 0 1 ${200-i*50} 0" fill="none" stroke="${i%2?b:a}" stroke-width="16"/>`),
  folha:(a,b)=>`<path d="M0 100C-110 40-80-70 0-100C80-70 110 40 0 100Z" fill="${a}"/><path d="M0 100V-50M0 40l42-42M0 40l-42-42M0-5l30-30M0-5l-30-30" stroke="${b}" stroke-width="9" fill="none"/>`
};
const boards=({n,color:c,a,b,s})=>[
  svg(c,`<g opacity=".13">${rep(48,i=>at(s(b,c),(i%8)*180+(Math.floor(i/8)%2?90:0),Math.floor(i/8)*180,.4))}</g>${at(s(a,b),600,370,1.8)}${txt(600,720,n,b,110)}`),
  svg(c,[[c,a,b],[a,c,b],[b,c,a],['#141414',b,a]].map(([g,x,y],i)=>`<g transform="translate(${i%2*600} ${i>1?450:0})"><rect width="600" height="450" fill="${g}"/>${at(s(x,y),300,185,1.05)}${txt(300,375,n,x,48)}</g>`).join('')),
  svg(b,[[430,340,c,a,b],[770,560,a,c,b]].map(([x,y,g,p,q])=>at(`<rect x="-250" y="-140" width="520" height="300" rx="12" opacity=".2"/><rect x="-260" y="-150" width="520" height="300" rx="12" fill="${g}"/>${at(s(p,q),0,-30,.75)}${txt(0,105,n,p,40)}`,x,y,1,-12)).join('')),
  svg(a,`<rect x="345" y="75" width="540" height="780" opacity=".25"/><svg x="330" y="60" width="540" height="780"><rect width="540" height="780" fill="${c}"/>${at(s(a,b),400,300,3.6,-15)}${txt(36,735,n,b,60,'')}</svg>`)
];
const spin=(s,d,r=360)=>`<g>${s}<animateTransform attributeName="transform" type="rotate" from="0" to="${r}" dur="${d}s" repeatCount="indefinite"/></g>`;
const orbita=(c,a,b)=>svg(c,at(`<circle r="70" fill="${a}"/>${[150,240,330].map((r,i)=>`<circle r="${r}" fill="none" stroke="${b}" stroke-width="3" opacity=".4"/>`+spin(`<circle cx="${r}" r="${34-i*7}" fill="${i%2?a:b}"/>`,4+i*3,i%2?-360:360)).join('')}`,600,450));
const pulso=(c,a,b)=>svg(c,rep(15,i=>`<rect x="${165+i*60}" y="250" width="34" height="400" rx="17" fill="${i%3?a:b}"><animate attributeName="height" values="60;400;60" dur="1.8s" begin="${-i*.17}s" repeatCount="indefinite"/><animate attributeName="y" values="420;250;420" dur="1.8s" begin="${-i*.17}s" repeatCount="indefinite"/></rect>`));
const dunas=(t,m,l)=>svg('',`<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${t}"/><stop offset="1" stop-color="${m}"/></linearGradient></defs><rect width="1200" height="900" fill="url(#g)"/><circle cx="820" cy="330" r="95" fill="${l}"/><path d="M0 560Q350 380 700 560T1200 500V900H0Z" opacity=".25"/><path d="M0 700Q300 520 640 690T1200 620V900H0Z" opacity=".4"/><path d="M0 820Q500 650 1200 800V900H0Z" opacity=".65"/>`);
const cidade=(t,p,l)=>svg(t,`<circle cx="260" cy="200" r="70" fill="${l}"/>`+rep(10,i=>{const h=260+(i*137)%380;return `<g transform="translate(${i*120} ${900-h})"><rect width="112" height="${h}" fill="${p}"/>${rep(Math.floor(h/55)*3,k=>(k*7+i*5)%4?`<rect x="${16+k%3*30}" y="${20+Math.floor(k/3)*50}" width="18" height="26" fill="${l}" opacity="${(k+i)%3?.85:.3}"/>`:'')}</g>`}));

const mono=c=>`<g fill="none" stroke="${c}" stroke-width="26"><path d="M30 12V180H185"/><circle cx="122" cy="82" r="50"/></g>`;
const LOGO=svg('',mono('#fff')+txt(225,100,'Letícia','#fff',92,'textLength="380" lengthAdjust="spacingAndGlyphs"')+txt(225,175,'ORLANDO','#fff',56,'textLength="380" lengthAdjust="spacingAndGlyphs"'),620,200);
const ICON=svg('',`<rect width="200" height="200" rx="40" fill="#ff7a3d"/>${at(mono('#2b1736'),24,24,.76)}`,200,200);
const BANNER=svg('#ff7a3d',`<circle cx="1330" cy="430" r="330" fill="none" stroke="#2b1736" stroke-width="170"/><path d="M760-50V960H1970" fill="none" stroke="#f6d9ff" stroke-width="170"/><circle cx="330" cy="260" r="170" fill="#7b3fe4"/><path d="M0 700q120-120 240 0t240 0 240 0" fill="none" stroke="#2b1736" stroke-width="46"/>${rep(35,i=>`<circle cx="${1560+i%7*50}" cy="${90+Math.floor(i/7)*50}" r="9" fill="#fff"/>`)}`,1920,1080);

const DEMO=[
  ...[
    {n:'Maré Alta',color:'#0d4a52',a:'#ff8a5c',b:'#f3ead7',s:sym.mare,category:'Identidade visual',description:'Marca para uma escola de surfe fictícia, inspirada no movimento das ondas.'},
    {n:'Café Trinca',color:'#4a1f1a',a:'#f2b544',b:'#f7e6d0',s:sym.trinca,category:'Marca e embalagem',description:'Três grãos, três origens: identidade para uma cafeteria fictícia.'},
    {n:'Festival Eco',color:'#3a1d6e',a:'#ff5fa2',b:'#d9f25e',s:sym.eco,category:'Cartazes',description:'Sistema visual para um festival de música fictício.'},
    {n:'Jardim Norte',color:'#1d4a2e',a:'#f08fb0',b:'#e4f0d0',s:sym.folha,category:'Identidade visual',description:'Marca para uma loja de plantas fictícia.'}
  ].map(w=>({...w,page:'graphic-design',imgs:boards(w)})),
  {n:'Órbita',page:'motion-graphics',color:'#16205c',category:'Vinheta',description:'Estudo de vinheta em loop.',imgs:[orbita('#16205c','#ff7a3d','#cfe0ff'),orbita('#ff7a3d','#16205c','#fff')]},
  {n:'Pulso',page:'motion-graphics',color:'#5c1238',category:'Animação de marca',description:'Barras que reagem ao ritmo.',imgs:[pulso('#5c1238','#ff8fb8','#ffe08a'),pulso('#ffe08a','#5c1238','#e0447c')]},
  {n:'Dunas',page:'photography',color:'#6b2a1c',category:'Paisagem',description:'Ilustrações provisórias. Substitua por fotos.',imgs:[dunas('#5b2a6e','#ff9a5a','#ffe9b8'),dunas('#17466b','#f3b58a','#fff4dc')]},
  {n:'Cidade Acesa',page:'photography',color:'#1c2347',category:'Urbano',description:'Ilustrações provisórias. Substitua por fotos.',imgs:[cidade('#2f3a75','#141a38','#ffd36b'),cidade('#d9668a','#3a1740','#ffe3a8')]}
];

A.demo=async()=>{
  if(!confirm('Carregar os trabalhos fictícios e substituir nome, logo, banner e textos do site?'))return;
  const send=(s,n)=>up(new File([s],n+'.svg',{type:'image/svg+xml'}));
  const names={'graphic-design':'Graphic Design','motion-graphics':'Motion Graphics',photography:'Photography'}, id={};
  const pages=ok(await SB.from('pages').select('id,slug'));
  for(const [k,t] of Object.entries(names))
    id[k]=pages.find(p=>p.slug===k)?.id||ok(await SB.from('pages').insert({title:t,slug:k,pos:9}).select().single()).id;
  for(const [i,w] of DEMO.entries()){
    const urls=[]; for(const s of w.imgs)urls.push(await send(s,'trabalho'));
    const r=ok(await SB.from('works').insert({page_id:id[w.page],title:w.n,category:w.category,description:w.description,color:w.color,cover:await send(w.imgs[0],'capa'),pos:i,featured:[0,2,4,6].includes(i),visible:true}).select().single());
    ok(await SB.from('media').insert(urls.map((url,pos)=>({work_id:r.id,url,kind:'image',pos}))));
  }
  const cur=ok(await SB.from('settings').select('data').single()).data;
  ok(await SB.from('settings').update({data:{...cur,name:'Letícia Orlando',bg:'#2b1736',headline:'Marcas com cor, forma e movimento',
    logo:await send(LOGO,'logo'),favicon:await send(ICON,'icone'),banner:await send(BANNER,'banner'),
    contact_title:'Vamos criar juntos?',contact_text:'Conte sobre sua marca, seu prazo e sua ideia.',
    links:'GitHub | https://github.com\nLinkedIn | https://www.linkedin.com\nBehance | https://www.behance.net'}}).eq('id',1));
  toast('Demonstração carregada');
};