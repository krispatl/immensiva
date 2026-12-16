'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const lang=document.documentElement.lang, t=(en,ca,es)=>({en,ca,es}[lang]||en);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={
 right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',down:'M12 3v18m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',go:'M5 19 19 5M6 5h13v13',chev:'M6 9l6 6 6-6',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
 close:'M5 5l14 14M19 5 5 19', menu:'M2 8h20M2 16h20', gallery:'M2 4h20v16H2zM2 17l6-6 5 5 4-4 5 5M15 8.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12zm3-12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',shrink:'M9 3v6H3m12-6v6h6m0 6h-6v6M3 15h6v6',
 pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8z'
};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.55" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const num=i=>String(i).padStart(2,'0'),arr=ico('go');
const circ=(k,title,role)=>`<button class="round ${role}" aria-label="${title}" title="${title}">${ico(k)}</button>`;
const programme=t('Programme','Programa','Programa'),projects=t('Projects','Projectes','Proyectos'),artists=t('Artists','Artistes','Artistas'),archive=t('Archive','Arxiu','Archivo'),about=t('About','Qui som','Nosotros'),contact=t('Contact','Contacte','Contacto');
const prev=t('Previous','Anterior','Anterior'),next=t('Next','Següent','Siguiente'),closeText=t('Close','Tanca','Cerrar'),gallery=t('Photo gallery','Galeria de fotos','Galería de fotos');
const expo='esp-immensiva-expo-2026',festival='esp-immensiva-festival-2026-collective-cartographies',nea='esp-immensiva-x-neapolis',res='esp-immensiva-residency-2026-collective-cartographies',days='esp-immensiva-days-2026';
const read=(key,label)=>`<a href="#read/${key}">${label} ${arr}</a>`;
const anchors=[['programme',programme],['projects',projects],['artists',artists],['archive',archive],['about',about]];
$('#nav').innerHTML=anchors.map(([dest,label])=>`<a href="#${dest}">${label}</a>`).join('');
$('.skip').textContent=programme;
$('.tools').innerHTML=`<div class="language"><button aria-expanded="false" aria-label="${t('Language','Idioma','Idioma')}" id="lang">${ico('globe')} ${lang.toUpperCase()} ${ico('chev')}</button><div hidden>${['en','ca','es'].map((l,i)=>`<a lang="${l}" href="${l==='en'?'index':l}.html">${['English','Català','Español'][i]}</a>`).join('')}</div></div><a class="reach" href="#contact">${contact} ${arr}</a><button id="burger" aria-controls="nav" aria-expanded="false" aria-label="Menu">${ico('menu')}</button>`;
const menu=open=>{document.body.classList.toggle('menu',open);$('#burger').setAttribute('aria-expanded',open);$('#burger').innerHTML=ico(open?'close':'menu')};
$('#burger').onclick=()=>menu(!document.body.classList.contains('menu'));
$('#lang').onclick=()=>{let panel=$('.language div');panel.hidden=!panel.hidden;$('#lang').setAttribute('aria-expanded',!panel.hidden);$$('.language a').forEach(a=>a.hash=location.hash)};
document.addEventListener('click',e=>{if(!e.target.closest('#lang')){$('.language div').hidden=true;$('#lang').setAttribute('aria-expanded',false)}if(!e.composedPath().includes(document.getElementById("burger"))&&document.body.classList.contains('menu'))menu(false)});
function header(){ $('header').classList.toggle('scrolled',scrollY>45) }
addEventListener('scroll',header,{passive:true});header();
const slides=[
 ['IMMENSIVA FESTIVAL 2026',t('Collective<br>Cartographies','Cartografies<br>col·lectives','Cartografías<br>colectivas'),
 t('International festival of immersive art and technology','Festival internacional d’art immersiu i tecnologia','Festival internacional de arte inmersivo y tecnología'),
 t('Explore 2026','Explora el 2026','Explora 2026'),'programme',''],
 [t('Exhibition','Exposició','Exposición')+' · 18.12.2026','IMMENSIVA<br>× Neàpolis','Vilanova i la Geltrú &nbsp; / &nbsp; 12:00 – 17:00',
 t('Visit the exhibition','Visita l’exposició','Visita la exposición'),'read/'+nea,'fest4'],
 [t('Artists in residence','Artistes en residència','Artistas en residencia')+' 2026',t('Immersive<br>works','Obres<br>immersives','Obras<br>inmersivas'),t('From Valencian folklore to the future ruins of Barcelona','Del folklore valencià a les futures ruïnes de Barcelona','Del folclore valenciano a las futuras ruinas de Barcelona'),t('Discover projects','Descobreix els projectes','Descubre los proyectos'),'projects','violet']
];
let slide=0;
const soundOff=t('Sound off','So desactivat','Sonido desactivado'),soundOn=t('Sound on','So activat','Sonido activado');
const full=t('Immersive view','Vista immersiva','Vista inmersiva');
$('.controls').innerHTML=`<div class="slider">${circ('left',prev,'prev')}${circ('right',next,'next')}<span class="current">01</span><div class="track"><i></i></div><span>03</span></div>
<div class="experience"><button id="motion"></button><button id="sound" aria-label="${soundOff}" aria-pressed="false"><span class="wave">${[4,10,16,8,19,12,6,13,5].map(x=>`<i style="height:${x}px"></i>`).join('')}</span><span>${soundOff}</span></button><button id="expand" title="${full}" aria-label="${full}">${ico('expand')}</button></div>`;
function switchScene(i){
 slide=(i+3)%3;
 const [tag,name,sub,cta,link,img]=slides[slide];
 $('#home').dataset.slide=slide;
 if(img)$('.backdrop').src='media/'+img+'.webp';
 $('.copy').innerHTML=`<div class="eyebrow"><i></i>${tag}${slide===0?' &nbsp; / &nbsp; Barcelona':''}</div><h1>${name}</h1><p>${sub}</p>
 <div class="actions"><a class="button" href="#${link}">${cta} ${ico(link.startsWith('read')?'go':'down')}</a>
 <a href="#film" class="galleryButton">${ico('play')} ${t('Watch highlights','Veure el vídeo','Ver el vídeo')}</a></div>`;
 $('.current').textContent=num(slide+1);$('.track i').style.transform='translateX('+(slide*100)+'%)';
}
switchScene(0);
$('.slider .prev').onclick=()=>switchScene(slide-1);$('.slider .next').onclick=()=>switchScene(slide+1);
const works=[
 ['Modern Fossils','Niall Hill, Francisco Macià & Sergio Sánchez','fossils',5],
 ['Imaginary Lines','Juan Pablo Urgilés & Ángel Jumbo · Imán Transmedia','lines',1],
 ['Feu Bleu','Raphaëlle Brissette & Victoria Emanuelle','bleu',2],
 ['Ancient Future Underwater','Yuma Ito & Aimi Sekiguchi','under',4],
 ['Relats de la Terra','Alayna Hughes & Lien Tran (LIÊNA) · Team Rat Penat','terra',0],
 ['Lord Lyrical','Kendrick Jeru Davis (Jeru the Damaja)','lyrical',3],
 ['O','Ferran Gordillo','gordillo',6]
];
const projectFilms=residencyFilms(t);
const clockTime=sec=>Math.floor(sec/60)+':'+num(sec%60);
const photos=['fest6','blue','red','gestures','violet','fest15','fest25','op5','op3','op1','op7','op2','op9','op8','fest4','fest12','fest20','fest9','st2','fest23'];
const exhibition=t('Exhibition','Exposició','Exposición'),residency=t('Residency','Residència','Residencia');
const events=[
 ['18.12',nea,'IMMENSIVA × Neàpolis','Vilanova i la Geltrú'],
 ['10–13.11',days,'IMMENSIVA Days',t('Talks & encounters','Xerrades i trobades','Charlas y encuentros')],
 ['04–09.11',expo,'IMMENSIVA Expo',exhibition],
 ['Feb – Nov',res,'IMMENSIVA '+residency,t('Research & production','Recerca i producció','Investigación y producción')],
 ['22–26.01','esp-mit-reality-hack-2026-barcelona-node','MIT Reality Hack',t('Barcelona node','Node de Barcelona','Nodo de Barcelona')]
];
const chip=(label,dest)=>`<a class="chip" href="#${dest}">${label} ${arr}</a>`;
const tag=text=>`<div class="eyebrow"><i></i>${text}</div>`;
$('#programme').innerHTML=`<div class="intro">${tag(t('7th edition','7a edició','7.ª edición')+' &nbsp;/&nbsp; Barcelona')}<div><h2>${t('What can a map remember?','Què pot recordar un mapa?','¿Qué puede recordar un mapa?')}</h2><p>${t('A voice inside a buried object. A constellation measured by hand. At Espronceda in Barcelona, the artists of IMMENSIVA 2026 invited visitors to trace a place through the memories of the people who live there.','Una veu dins d’un objecte enterrat. Una constel·lació mesurada a mà. A Espronceda, a Barcelona, els artistes d’IMMENSIVA 2026 van convidar el públic a resseguir un lloc a través dels records de les persones que hi viuen.','Una voz dentro de un objeto enterrado. Una constelación medida a mano. En Espronceda, en Barcelona, los artistas de IMMENSIVA 2026 invitaron al público a trazar un lugar a través de los recuerdos de quienes lo habitan.')}</p>${read(festival,t('Festival overview','El festival','El festival'))}</div></div>
<div class="programmeGrid"><a href="#gallery/1" class="feature"><img loading="lazy" src="media/red.webp" alt="IMMENSIVA Festival 2026"><video data-film="stage" muted playsinline loop preload="none" poster="media/red.webp" aria-hidden="true"></video><span>${ico('gallery')} ${gallery}</span></a>
<div class="events"><h2>${programme} 2026</h2>${events.map(([date,key,name,place])=>`<a href="#read/${key}"><span class="mono">${date}</span><span>${name}<small>${place}</small></span>${arr}</a>`).join('')}</div></div>
<div class="chips">${chip(t('All 2026','Tot el 2026','Todo 2026'),'archive/2026')}${chip(t('Education','Formació','Formación'),'read/educational-program-immensiva-2026')}${chip(t('Project proposal','Proposta de projecte','Propuesta de proyecto'),'read/immensiva-2026-project-proposal')}${chip(t('Past open call','Convocatòria tancada','Convocatoria cerrada'),'read/immensiva-residency-open-call-2026')}</div>`;
$('#projects').innerHTML=`<div class="sectionHead"><h2>${projects} <em>2026</em></h2>${chip(artists,'artists')}</div><div class="works">${works.map(([name,who,img],i)=>`<a href="#work/${i+1}"><div><img src="media/${img}.webp" loading="lazy" alt=""><video data-film="${img}" muted playsinline loop preload="none" aria-hidden="true"></video><span class="runtime">${ico('play')}${clockTime(projectFilms[img][0])}</span></div><h3>${name} ${arr}</h3><p>${who}</p></a>`).join('')}</div>${chip(t('Earlier projects','Projectes anteriors','Proyectos anteriores'),'read/artprojects')}`;
const topics=[['artists',artists],['read/artprojects',projects],['read/activites',t('Activities','Activitats','Actividades')],['read/projects-innovation',t('Innovation','Innovació','Innovación')],['read/eu-projects',t('EU projects','Projectes europeus','Proyectos europeos')],['read/nubia','NUBIA'],['read/b2b-projects-commissioned-work',t('Commissions','Encàrrecs','Encargos')]];
const all=t('All','Tot','Todo');
$('#archive').innerHTML=`<div class="sectionHead"><h2>${archive}</h2><label>${ico('search')}<input type="search" aria-label="${archive}" placeholder="${t('Search names, works, events','Cerca noms, obres, actes','Buscar nombres, obras, eventos')}"></label></div>
<div class="years">${['','2026','2025','2024','2023','2022','2021','2020'].map(y=>`<button data-year="${y}">${y||all}</button>`).join('')}</div>
<div id="results"></div><button id="more" class="chip"></button><div class="chips">${topics.map(([dest,label])=>chip(label,dest)).join('')}</div>`;
const mission=t(
 'IMMENSIVA is ESPRONCEDA’s international platform for immersive art, emerging technologies and digital culture.',
 'IMMENSIVA és la plataforma internacional d’ESPRONCEDA dedicada a l’art immersiu, les tecnologies emergents i la cultura digital.',
 'IMMENSIVA es la plataforma internacional de ESPRONCEDA dedicada al arte inmersivo, las tecnologías emergentes y la cultura digital.'
);
const practice=t(
 'Since 2019, our residencies in Barcelona have brought artists, researchers and technologists together to experiment and create collectively. At the festival, the public becomes part of the work. In a shared XR installation, a gesture on one side of the gallery can change what someone sees on the other.',
 'Des del 2019, les nostres residències a Barcelona reuneixen artistes, investigadors i tecnòlegs per experimentar i crear col·lectivament. Al festival, el públic forma part de l’obra. En una instal·lació de realitat estesa (XR) compartida, un gest a un extrem de la sala pot canviar el que veu algú a l’altre extrem.',
 'Desde 2019, nuestras residencias en Barcelona reúnen a artistas, investigadores y tecnólogos para experimentar y crear colectivamente. En el festival, el público forma parte de la obra. En una instalación de realidad extendida (XR) compartida, un gesto en un extremo de la sala puede cambiar lo que ve alguien en el otro.'
);
const installationAlt=t(
 'Participants wearing headsets reach towards a violet installation at IMMENSIVA.',
 'Participants amb ulleres de realitat virtual estenen les mans davant d’una instal·lació de llum violeta a IMMENSIVA.',
 'Participantes con visores de realidad virtual extienden las manos ante una instalación de luz violeta en IMMENSIVA.'
);
$('#about').innerHTML=`<div>${tag(about)}<h2>IMMENSIVA</h2><p>${mission}</p><p>${practice}</p><div class="chips">${chip(t('Team, advisors & partners','Equip, assessors i socis','Equipo, asesores y socios'),'read/about-immensiva')}${chip('Espronceda','read/esp-immensiva')}</div></div><img loading="lazy" src="media/installation.webp" alt="${installationAlt}">`;
$('#contact').innerHTML=`<div>${tag(contact)}<a class="email" href="mailto:info@espronceda.net">info@espronceda.net ${arr}</a></div>
<div><a href="https://www.espronceda.net/" target="_blank" rel="noopener">ESPRONCEDA ${arr}</a><p>Carrer d’Espronceda 326, Nau 5<br>08027 Barcelona</p>${read('origin',t('Contact details','Dades de contacte','Datos de contacto'))}</div>
<div><a href="https://www.instagram.com/esproncedabcn/">Instagram ${arr}</a><a href="https://www.facebook.com/esproncedabcn">Facebook ${arr}</a><a href="#home">${t('Back to top','Inici','Inicio')} ${ico('up')}</a></div><div class="legal">© IMMENSIVA &nbsp; 2026 ${['privacy-policy','cookies-policy','terms-and-conditions'].map((k,i)=>read(k,[t('Privacy','Privacitat','Privacidad'),t('Cookies','Galetes','Cookies'),t('Terms','Condicions','Condiciones')][i])).join('')}</div>`;

const partnerList=['8f9b67e3d9 Generalitat de Catalunya','e5d0708d56 YouTube for Nonprofits','cbc1a38627 New European Bauhaus','f4b1b274ff Ministerio de Cultura','be6245cd66 Ajuntament de Barcelona','472310ecb8 VERTIGO','6e75b61c45 S+T+ARTS','d1a8a25449 LAIA','657175188c European Year of Cultural Heritage','2c5d2b35e5 ENCATC','181b725ba0 Cannes XR','abe5f4d805 MIRA','c572501b49 Studio 3','eb95dc4f06 Helsinki XR Center','a58db031b4 University for the Creative Arts','45d16660c8 Ars Electronica','1d310c228f Garage Stories','74a4de8b7c Fabbula','933e0c5426 Foro Cultural de Austria en Madrid','e4fc150d75 Lemongrass','b3387770cc Res Artis','611e6b4d5f AIR TV','c810f06fe0 Universitat de Barcelona','8fe62d2f6e La Biennale di Venezia'];
// Use viewports onto the approved artwork so the order and lettering stay intact.
function mark(id,box,width,height,name){
 return `<svg class="mark" role="img" aria-label="${name}" viewBox="${box}"><title>${name}</title><image href="collection/${id}.webp" width="${width}" height="${height}"/></svg>`;
}
const row=(box,label)=>mark('69bb0dea48',box,819,1024,label);
const staff=[
 [t('Direction & XR','Direcció i XR','Dirección y XR'),'Kris Pilcher'],
 [t('Programme & education','Programa i educació','Programa y educación'),'Maria Rubies'],
 [t('Finance & logistics','Finances i logística','Finanzas y logística'),'Maria Mantzakou'],
 [t('Communications','Comunicació','Comunicación'),'Malena Vinay Cano'],
 [t('Research','Recerca','Investigación'),'Daniel González-Franco'],
 [t('Programme support','Suport al programa','Apoyo al programa'),'Alex Westfall'],
 [t('Direction, Espronceda','Direcció, Espronceda','Dirección, Espronceda'),'Henrik Sprengel'],
 [t('Film & photographs','Vídeo i fotografies','Vídeo y fotografías'),'Arxiu ESPRONCEDA']
];
$('#credits').insertAdjacentHTML('beforeend',`<details class="credits" open><summary>${t('2026 credits','Crèdits 2026','Créditos 2026')}</summary><dl>${staff.map(([role,name])=>`<div><dt>${role}</dt><dd>${name}</dd></div>`).join('')}</dl></details>`);
$('#credits').insertAdjacentHTML('afterend',`<section class="block" id="partners">
<div class="by"><a href="https://www.espronceda.net/"><img src="media/espronceda.png" alt="Espronceda Institute of Art & Culture"></a>${tag('IMMENSIVA 2026 &nbsp; / &nbsp; '+t('Sponsors & partners','Patrocinadors i col·laboradors','Patrocinadores y colaboradores'))}</div>
<a class="sponsors" href="#read/${expo}">${row('7 965 112 55','STYLY')}${row('122 965 118 55','spark')}${row('244 965 100 55','PICO')}${row('349 965 48 55','XR4Europe')}${row('405 965 146 55','Barcelona')}${row('556 965 253 55','Generalitat de Catalunya · Departament de Cultura')}</a>
<div class="additional"><a href="#read/${nea}">18.12.26 ${mark('b6e8e21d40','176 365 445 70',768,960,'Neàpolis')}</a></div>
<details><summary>${t('Partner network across editions','Xarxa de col·laboradors de totes les edicions','Red de colaboradores de todas las ediciones')}</summary><div class="logos">${partnerList.map(s=>`<img loading="lazy" src="collection/${s.slice(0,10)}.webp" alt="${s.slice(11)}" title="${s.slice(11)}">`).join('')}</div></details></section>`);
const yearPosters={2026:'f88bb364fe',2025:'5d34a5d3b2',2024:'490fa90f2e',2023:'fc0f904579',2022:'dea64d5d9d',2021:'a22bacd587',2020:'46eef4e087'};
const titles={'2026':'Collective Cartographies','2025':'XR Social Blocks','2024':'Gaia’s Immensity','2023':'Be Irreverent','2022':'A Social and Visionary Metaverse','2021':'IMMENSIVA International Residency','2020':'VR/AI Residency & Quintessence Dome Lab'};
const covers=['46eef4e087','737a284462','bb0ebf5422','fc0f904579','e32a3dc777','37e98a2825'];
const cover=y=>y==='2026'?'media/fest12.webp':'collection/'+covers[Number(y)-2020]+'.webp';
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const srcLabel=k=>k.startsWith('esp-')?'Espronceda':'IMMENSIVA';
const hit=(dest,title,by)=>`<a class="result" href="#${dest}"><span class="mono">${by}</span><span>${esc(title)}</span>${arr}</a>`;
const docRow=key=>hit('read/'+key,records[key].title,[records[key].year,srcLabel(key)].filter(Boolean).join(' · '));
const yearRow=y=>`<a class="edition" href="#archive/${y}"><img alt="" loading="lazy" src="${cover(y)}"><b>${y}</b><span>${titles[y]}</span>${arr}</a>`;
const search=$('#archive input'),results=$('#results'),more=$('#more');
const noHits=t('No matches. Try another name or year.','Cap resultat. Prova un altre nom o any.','Sin resultados. Prueba otro nombre o año.');
let index=[],year='',shown=10;
function renderResults(){
 const q=clean(search.value.trim());
 $$('.years button').forEach(b=>b.setAttribute('aria-pressed',String(year===b.dataset.year)));
 const matches=index.filter(({id,text})=>(!year||records[id].year===year)&&(!q||text.includes(q)));
 const home=!year&&!q;
 let body=home?Object.keys(titles).reverse().map(yearRow).join('')+`<a class="origin" href="#read/esp-immensiva">2019 &nbsp; / &nbsp; ${t('The origins of IMMENSIVA','Els orígens d’IMMENSIVA','Los orígenes de IMMENSIVA')} ${arr}</a>`:'';
 if(year)body+=`<div class="yearIntro"><a class="yearArt" href="#poster/${year}"><img src="collection/${yearPosters[year]}.webp" alt="IMMENSIVA ${year}"><span>${ico('expand')}</span></a><div><h3>${titles[year]}</h3><p>${editions[year]}</p>${year==='2026'?chip(projects,'projects'):''}</div></div>`;
 const direct=(!year||year==='2026')&&q?works.map(([name,who],i)=>clean(name+' '+who).includes(q)?hit('work/'+(i+1),name,'2026 · '+projects):'').join(''):'';
 if(!home)body+=direct+matches.slice(0,shown).map(({id})=>docRow(id)).join('')+(!matches.length&&!direct?`<p>${noHits}</p>`:'');
 results.innerHTML=body;
 more.hidden=!home&&shown>=matches.length;
 more.textContent=home?t('Browse all records','Tots els registres','Todos los registros'):t('Show more','Mostra’n més','Ver más')+'  +';
}
more.onclick=()=>{if(!year&&!search.value.trim()){showAll()}else{shown+=12;renderResults()}};
function showAll(){
 year='';results.innerHTML=index.map(({id})=>docRow(id)).join('');more.hidden=true;
}
search.oninput=()=>{shown=12;renderResults()};
$$('.years button').forEach(b=>b.onclick=()=>{
 search.value='';year=b.dataset.year;shown=50;renderResults();activeHash='#archive'+(year?'/'+year:'');
 history.replaceState(null,'','#archive'+(year?'/'+year:''));
});
const dialog=$('dialog'),modal=$('#modal');
let backHash='',activeHash='',focusBefore;

function stopScreening(){
 const v=modal.querySelector('video');
 if(!v)return;
 v.pause();v.removeAttribute('src');v.load();
}
dialog.addEventListener('close',()=>{if(!dialog.open){stopScreening();modal.replaceChildren()}});
function openModal(title,content,cls='',subtitle=''){
 stopScreening();
 if(!dialog.open){backHash=activeHash;focusBefore=document.activeElement}
 dialog.className=cls;
 modal.innerHTML=`<div class="modalBar"><a href="#home" class="modalBrand">IMMENSIVA</a><span>${subtitle}</span>${circ('close',closeText,'dismiss')}</div><div class="body"><h2 id="modalHeading">${title}</h2>${content}</div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('.dismiss').onclick=closeModal;$('.dismiss').focus({preventScroll:true});
}
function closeModal(){
 dialog.close();history.replaceState(null,'',location.pathname+location.search+backHash);
 activeHash=backHash;focusBefore?.focus({preventScroll:true});
}
dialog.oncancel=e=>{e.preventDefault();closeModal()};
dialog.addEventListener('click',e=>{if(e.target===dialog)closeModal()});
const source=k=>`<a class="source" href="${esc(records[k].url)}" target="_blank" rel="noopener noreferrer">${srcLabel(k)} · ${t('Original page','Pàgina original','Página original')} ${arr}</a>`;
function article(k){
 const r=records[k];
 openModal(esc(r.title),`<div class="citation">${source(k)} ${r.lang!==lang?' · '+r.lang.toUpperCase():''}</div><article lang="${r.lang}">${r.html}</article>`,'reader',[archive,r.year].filter(Boolean).join(' / '));
 if(k===festival||k===expo||k===days||k===res||k==='immensiva-residency-open-call-2026'){
  $$('article a[href*="calendly.com"],article a[href*="docs.google.com/forms"]').forEach(a=>a.replaceWith(a.textContent+' ('+t('closed','tancat','cerrado')+')'));
 }
 const first=$('article > h3:first-child');if(first&&clean(first.textContent.trim())===clean(r.title))first.remove();
}
function profile([id,name,text,instagram]){
 const social=instagram?`<a class="artistLink" target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/${instagram}/">@${instagram} ${arr}</a>`:'';
 return `<div class="resident"><img src="artists/${id}.webp" loading="lazy" alt="" width="140" height="140"><div><h4>${name}</h4><p>${text}</p>${social}</div></div>`;
}
function work(i){
 const [name,who,img,order]=works[i];
 const [seconds,team]=projectFilms[img];
 const play=t('Watch film','Veure el vídeo','Ver el vídeo');
 const meet=team.length===1?t('Meet the artist','Coneix l’artista','Conoce al artista'):t('Meet the artists','Coneix els artistes','Conoce a los artistas');
 const caption=img==='lyrical'?t('Headset recording','Captura des del visor','Captura desde el visor'):t('Festival film excerpt','Fragment del vídeo del festival','Fragmento del vídeo del festival');
 const credit=[0,2].includes(i)?'<p class="production" lang="en">Produced within the framework of IMMENSIVA Residency 2026 – Collective Cartographies, with the support of Espronceda – Institute of Art and Culture, and developed using STYLY technologies.</p>':'';
 const poster=img==='bleu'?`<details class="print"><summary>${t('Official poster','Cartell oficial','Cartel oficial')}</summary><img src="media/bleu.webp" alt="Feu Bleu"></details>`:'';
 openModal(name,`<div class="projectIntro"><p class="byline">${who}</p><button class="meet">${meet} ${ico('down')}</button></div>
  <figure>
   <div class="player">
    <video playsinline preload="none" aria-label="${name}" hidden></video>
    <button class="watch" aria-label="${play} · ${name} · ${clockTime(seconds)}">
     <img src="media/${img}.webp" alt=""><span>${ico('play')} ${play} <small>${clockTime(seconds)}</small></span>
    </button>
   </div>
   <figcaption>${caption} · ${t('ESPRONCEDA Archive','Arxiu ESPRONCEDA','Archivo ESPRONCEDA')} · 2026</figcaption>
  </figure>
  <article>${descriptions[order]}</article>${poster}
  <section class="residents"><h3 tabindex="-1">${meet}</h3>${team.map(profile).join('')}</section>
  ${credit}
  <div class="chips">${chip('IMMENSIVA Expo','read/'+expo)}${chip(next+' · '+works[(i+1)%7][0],'work/'+((i+1)%7+1))}</div>`,'reader project',projects+' / 2026');
 const video=modal.querySelector('video'),watch=$('.watch');
 watch.onclick=()=>{
  video.src='films/'+img+'.mp4';
  video.controls=true;video.hidden=false;watch.hidden=true;
  video.focus({preventScroll:true});
  video.play().catch(()=>{ /* Native controls remain available if playback requires another gesture. */ });
 };
 $('.meet').onclick=()=>{
  const heading=$('.residents h3');
  heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});
 };
}
function lightbox(i){
 openModal(gallery,`<img src="media/${photos[i]}.webp" alt="IMMENSIVA 2026, Barcelona · ${i+1}"><div class="galleryNav">${circ('left',prev,'prev')}<span>${num(i+1)} &nbsp; / &nbsp; ${photos.length}</span>${circ('right',next,'next')}</div>`,'lightbox','IMMENSIVA 2026 · Barcelona');
 $('.galleryNav .prev').onclick=()=>photoStep(-1);$('.galleryNav .next').onclick=()=>photoStep(1);
}
function photoStep(d){
 const n=(Number(location.hash.split('/')[1])-1+d+photos.length)%photos.length+1;
 history.replaceState(null,'','#gallery/'+n);lightbox(n-1);
}
const localPerson=id=>people[id][lang]||people[id].en||Object.values(people[id])[0];
function directory(){
 const rows=works.map(([name,who],i)=>[who,'work/'+(i+1),'2026 · '+name]).concat(Object.keys(people).map(id=>[localPerson(id)[0],'artist/'+id,artists]).sort((a,b)=>a[0].localeCompare(b[0])));
 openModal(artists,`<label>${ico('search')}<input type="search" aria-label="${artists}" placeholder="${t('Search artists','Cerca artistes','Buscar artistas')}"></label><div class="names"></div>${chip(t('Full biographies','Biografies completes','Biografías completas'),'read/artists')}`,'reader','2020 — 2026');
 const f=$('dialog input');
 f.oninput=()=>{$('.names').innerHTML=rows.filter(([who,_,what])=>clean(who+' '+what).includes(clean(f.value.trim()))).map(([who,dest,what])=>hit(dest,who,what)).join('')||noHits};
 f.oninput();
}
function route(){
 const [type,id]=location.hash.slice(1).split('/');
 if(type==='archive'&&id&&!Object.hasOwn(titles,id))return;
 if(type==='read'&&id&&!Object.hasOwn(records,id))return;
 if(type==='read'&&Object.hasOwn(records,id))return article(id);
 if(type==='artist'&&Object.hasOwn(people,id)){
   const [name,bio]=localPerson(id);
   openModal(esc(name),`<article>${bio}</article>${chip(artists,'artists')}`,'reader',artists);
   $('article h3')?.remove();return;
 }
 if(type==='artists')return directory();
 if(type==='poster'&&Object.hasOwn(yearPosters,id)){
  openModal('IMMENSIVA '+id, `<img src="collection/${yearPosters[id]}.webp" alt="IMMENSIVA ${id}">`,'lightbox',titles[id]);
  return;
 }
 if(type==='film'){
   openModal('IMMENSIVA 2026', '<video src="media/perform.mp4" controls autoplay muted playsinline loop poster="media/red.webp"></video>','lightbox screening','Collective Cartographies');
   return;
 }
 if(type==='work'&&works[id-1])return work(id-1);
 if(type==='gallery'&&photos[id-1])return lightbox(id-1);
 if(dialog.open)dialog.close();
 activeHash=location.hash;
 if(type==='archive'){
  year=Object.hasOwn(titles,id)?id:'';shown=50;search.value='';renderResults();
  $('#archive').scrollIntoView();
 }else if(type)document.getElementById(type)?.scrollIntoView();
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu(false);$('.language div').hidden=true;$('#lang').setAttribute('aria-expanded',false);if(document.body.classList.contains('expanded'))$('#expand').click()}
 if(e.target.matches('input,textarea,select,video')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 let d=e.key==='ArrowRight'?1:-1;
 if(dialog.open&&$('.galleryNav'))photoStep(d);else if(!dialog.open&&scrollY<innerHeight/2)switchScene(slide+d);
});
let touch;
document.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
document.addEventListener('touchend',e=>{
 if(!touch)return;
 const x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(x)>60&&Math.abs(x)>2*Math.abs(y)){
  if(dialog.open&&$('.galleryNav'))photoStep(x<0?1:-1);
  else if(!dialog.open&&e.target.closest('#home'))switchScene(slide+(x<0?1:-1));
 }
 touch=null;
},{passive:true});
document.addEventListener('DOMContentLoaded',()=>{
 index=Object.entries(records).map(([id,r])=>({id,text:clean([r.title,r.year,srcLabel(id),titles[r.year]||'',r.html.replace(/<[^>]+>/g,' ')].join(' '))})).sort((a,b)=>records[b.id].year.localeCompare(records[a.id].year));
 renderResults();route();addEventListener('hashchange',route);
});
