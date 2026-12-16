// Each caption belongs to one documented work, exhibition or publication.
function editionImages(){
 const expo25='IMMENSIVA Expo · 2025', day25='IMMENSIVA Day · 2025';
 const london='IMMENSIVA London — Barcelona', sigil='SiGiL · IMMENSIVA 2022';
 const lab='VR / AI Residency · 2020';
 const show23='Premi IMMENSIVA · 2023';
 const residency23='IMMENSIVA International Residence · 2023';
 return {
  2026:[
   ['media/installation','IMMENSIVA Expo · 2026','50% 40%','space'],
   ['media/fest12','Collective Cartographies · 2026','70% 36%'],
   ['media/gestures','IMMENSIVA Expo · 2026'],
   ['media/red','IMMENSIVA Festival · 2026'],
   ['media/op5','IMMENSIVA Expo · 2026']
  ],
  2025:[
   ['editions/duet25',expo25,'50% 36%','expo25'],
   ['editions/meetup25',day25,'57% 46%'],
   ['editions/archive25',expo25,'35% 44%'],
   ['editions/expo25',expo25],
   ['collection/07f828db09',day25],
   ['editions/opening25',expo25],
   ['collection/66381767f2',day25]
  ],
  2024:[
   ['collection/67b713d39d',london],
   ['editions/london24',london],
   ['collection/0ef22f77e3','Emotion Blender · 2024'],
   ['collection/82ecfd5b64','Emotion Blender · 2024']
  ],
  2023:[
   ['editions/2023',show23],
   ['editions/residence23',residency23],
   ['collection/92573c0f27','Ida Kvetny · Dragove'],
   ['collection/a9af959e83','Alba González · Morir de pie'],
   ['collection/041592082d','Maia Basso · Morir de pie'],
   ['collection/f1da419f5a','Ding Ding · Dragove'],
   ['collection/9cac016285','Carlos Reche · Dragove']
  ],
  2022:[
   ['collection/3000c61a2b',sigil,'50% 42%'],
   ['editions/sigil22',sigil],
   ['collection/d092794296',sigil],
   ['collection/ea24c5ac11','Strands of Mind · Adrian Meyer · Galaxy Network'],
   ['collection/3211932770','The Scream · Galaxy Network']
  ],
  2021:[
   ['editions/ritual21','Melting Memories · Refik Anadol','50% 52%'],
   ['collection/6ebadc5325','Theater of Inconveniences · Ars Electronica Garden Barcelona'],
   ['collection/c243c4b5c6','Mila Moleman · Ars Electronica Garden Barcelona'],
   ['collection/6c7090d0da','Oxytocina Machina · Ars Electronica Garden Barcelona']
  ],
  2020:[
   ['editions/venice20','Venice VR Expanded · Jacopo Salvi / La Biennale di Venezia','50% 40%'],
   ['collection/3df03de668',lab,'65% 42%'],
   ['collection/8b8debe71a',lab],
   ['collection/3af16177b7','Quintessence Dome Lab'],
   ['collection/a6ce5191c4',lab]
  ]
 };
}
function editionRow(y){
 const [first,other]=framesByYear[y];
 const cover=y==='2023'?['editions/premi23']:first;
 const image=([path,,focus='50% 50%'])=>`<img loading="lazy" decoding="async" src="${path}.webp" style="object-position:${focus}" alt="">`;
 const alt=first[3]?`<video data-film="${first[3]}" muted playsinline loop preload="none" aria-hidden="true"></video>`:image(other);
 return `<a class="edition" href="#archive/${y}">
   <div class="editionScene">${image(cover)}${alt}</div>
   <b>${y}</b><span>${titles[y]}</span><i>${arr}</i>
 </a>`;
}
function editionDetail(y){
 const posterLabel=t('View poster','Veure el cartell','Ver el cartel');
 const actions=chip(posterLabel,'poster/'+y)+(y==='2026'?chip(projects,'projects'):'');
 return `<div class="yearIntro">
   <div class="yearText">${tag('IMMENSIVA &nbsp; / &nbsp; '+y)}<h3>${titles[y]}</h3>
   <p>${editionStory(y)}</p><div class="chips">${actions}</div></div>
   <figure class="yearGallery" aria-label="${gallery} · ${y}">
    <a class="yearView"></a>
    <figcaption>${circ('left',prev,'prev')}<div aria-live="polite"></div>${circ('right',next,'next')}</figcaption>
   </figure>
 </div>`;
}
function bindEditionGallery(y,initial=0){
 const box=$('.yearGallery'),view=$('.yearView'),caption=$('.yearGallery figcaption div');
 const images=framesByYear[y];
 let n=0;
 function show(delta){
   n=(n+delta+images.length)%images.length;
   const [file,name,,clip]=images[n];
   const reel=clip?`<video data-film="${clip}" muted playsinline loop preload="none" aria-hidden="true"></video>`:'';
   view.href='#frames/'+y+'/'+(n+1);
   view.innerHTML=`<img src="${file}.webp" alt="${esc(name)}">${reel}<i>${ico(clip?'play':'expand')}</i>`;
   caption.innerHTML=`<span class="mono">${num(n+1)} / ${num(images.length)}</span> ${esc(name)}`;
 }
 box.querySelector('.prev').onclick=()=>show(-1);
 box.querySelector('.next').onclick=()=>show(1);
 box.onkeydown=e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key)){
     e.stopPropagation();
     show(e.key==='ArrowRight'?1:-1);
   }
 };
 let x,y0;
 view.ontouchstart=e=>{x=e.touches[0].clientX;y0=e.touches[0].clientY};
 view.ontouchend=e=>{
   const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y0;
   if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))show(dx<0?1:-1);
 };
 show(initial);
}
function editionLightbox(y,i){
 const imgs=framesByYear[y];
 const [file,label,,clip]=imgs[i];
 const screen=clip?`<video controls playsinline loop muted ${document.documentElement.classList.contains('still-page')?'':'autoplay'} poster="${file}.webp" src="media/${clip}.mp4" aria-label="${esc(label)}"></video>`:`<img src="${file}.webp" alt="${esc(label)}">`;
 openModal(titles[y],`${screen}
  <div class="galleryNav">${circ('left',prev,'prev')}<span>${num(i+1)} / ${num(imgs.length)} · ${esc(label)}</span>${circ('right',next,'next')}</div>`,'lightbox editionBox','IMMENSIVA '+y);
 $('.galleryNav .prev').onclick=()=>photoStep(-1);
 $('.galleryNav .next').onclick=()=>photoStep(1);
}

function editionStory(y){
 const stories={
  2026:t(
   'What does a place remember? Seven international projects mapped Catalonia through folklore, family stories and imagined futures. At ESPRONCEDA, visitors entered those maps together in shared XR.',
   'Què recorda un lloc? Set projectes internacionals van traçar mapes de Catalunya a partir del folklore, les històries familiars i els futurs imaginats. A ESPRONCEDA, el públic els va recórrer col·lectivament en realitat estesa.',
   '¿Qué recuerda un lugar? Siete proyectos internacionales trazaron mapas de Cataluña a partir del folclore, las historias familiares y los futuros imaginados. En ESPRONCEDA, el público los recorrió en grupo en realidad extendida.'),
  2025:t(
   'Standing still made you grow roots. Moving meant breaking them. In <em>why does my body keep rooting?</em>, Natalia Cabrera and Simone Garcia invited visitors to experience the ties between bodies in a shared virtual world.',
   'Si et quedaves quiet, et creixien arrels. Per moure’t, les havies de trencar. Amb <em>why does my body keep rooting?</em>, Natalia Cabrera i Simone Garcia convidaven el públic a experimentar els vincles entre els cossos en un món virtual compartit.',
   'Si te quedabas quieto, te crecían raíces. Para moverte, tenías que romperlas. Con <em>why does my body keep rooting?</em>, Natalia Cabrera y Simone Garcia invitaban al público a experimentar los vínculos entre los cuerpos en un mundo virtual compartido.'),
  2024:t(
   'After 388 days of drought, could you make it rain? Pluja d’il·lusions / Supercèl sent visitors on a cloud-seeding mission. Across the residency, artists and scientists explored the idea of Earth as a living system.',
   'Després de 388 dies de sequera, podries fer ploure? Pluja d’il·lusions / Supercèl convidava el públic a sembrar núvols. Durant la residència, artistes i científics van explorar la idea de la Terra com a sistema viu.',
   'Después de 388 días de sequía, ¿podrías hacer que lloviera? Pluja d’il·lusions / Supercèl invitaba al público a sembrar nubes. Durante la residencia, artistas y científicos exploraron la idea de la Tierra como sistema vivo.'),
  2023:t(
   'Two works took over the gallery for the first IMMENSIVA Expanded Experience Show. Morir de pie confronted visitors with the cost of life in an idealised future city. Dragove brought sculptures from different eras into the same space.',
   'Dues obres van ocupar la sala en la primera mostra IMMENSIVA Expanded Experience Show. Morir de pie plantejava quin preu pagaríem per viure en una ciutat ideal del futur. Dragove reunia en un mateix espai escultures d’èpoques diferents.',
   'Dos obras ocuparon la sala en la primera muestra IMMENSIVA Expanded Experience Show. Morir de pie planteaba qué precio pagaríamos por vivir en una ciudad ideal del futuro. Dragove reunía en un mismo espacio esculturas de distintas épocas.'),
  2022:t(
   'Could a virtual space feel sacred? For SiGiL, the resident artists combined high-definition scanning and mixed reality to create a collective journey through symbols and images.',
   'Un espai virtual pot ser sagrat? A SiGiL, els artistes residents van combinar l’escaneig d’alta definició i la realitat mixta per crear un viatge col·lectiu a través de símbols i imatges.',
   '¿Puede ser sagrado un espacio virtual? En SiGiL, los artistas residentes combinaron el escaneo de alta definición y la realidad mixta para crear un viaje colectivo a través de símbolos e imágenes.'),
  2021:t(
   'Artists in twelve cities worked together with VR, AI and spatial sound. In Barcelona, Refik Anadol presented Melting Memories, and the residents invited visitors into the collective virtual world of Theater of Inconveniences.',
   'Artistes de dotze ciutats van treballar plegats amb realitat virtual, intel·ligència artificial i so espacial. A Barcelona, Refik Anadol va presentar Melting Memories i els residents van convidar el públic a entrar al món virtual col·lectiu de Theater of Inconveniences.',
   'Artistas de doce ciudades trabajaron juntos con realidad virtual, inteligencia artificial y sonido espacial. En Barcelona, Refik Anadol presentó Melting Memories y los residentes invitaron al público a entrar en el mundo virtual colectivo de Theater of Inconveniences.'),
  2020:t(
   'The first residency brought VR and AI into the studios at ESPRONCEDA. At Quintessence Dome Lab, artists spent four weeks composing for a screen that surrounded the audience, combining 360° projection with motion sensors.',
   'La primera residència va portar la realitat virtual i la intel·ligència artificial als tallers d’ESPRONCEDA. A Quintessence Dome Lab, els artistes van dedicar quatre setmanes a crear per a una pantalla que envoltava el públic, combinant projeccions de 360° i sensors de moviment.',
   'La primera residencia llevó la realidad virtual y la inteligencia artificial a los talleres de ESPRONCEDA. En Quintessence Dome Lab, los artistas dedicaron cuatro semanas a crear para una pantalla que envolvía al público, combinando proyecciones de 360° y sensores de movimiento.')
 };
 return stories[y];
}
