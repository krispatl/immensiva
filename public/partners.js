// Native artwork from the festival master, partner files and official edition posters.
// Each entry gives the file, credit, display width and intrinsic size.
const marks={
 featured:[
  ["styly", "STYLY", 182, 655, 212],
  ["spark", "spark", 192, 747, 204],
  ["pico", "PICO", 172, 598, 200],
  ["xr4", "XR4Europe", 172, 1000, 333],
  ["barcelona", "Barcelona", 228, 892, 216],
  ["cultura", "Generalitat de Catalunya · Departament de Cultura", 131, 292, 174]
 ],
 past:[
  ["8f9b67e3d9", "Generalitat de Catalunya", 91, 292, 174],
  ["e5d0708d56", "YouTube for Nonprofits", 54, 126, 126],
  ["cbc1a38627", "New European Bauhaus", 99, 236, 129],
  ["f4b1b274ff", "Ministerio de Cultura", 147, 259, 95],
  ["be6245cd66", "Ajuntament de Barcelona", 151, 249, 89],
  ["472310ecb8", "VERTIGO", 54, 150, 150],
  ["6e75b61c45", "S+T+ARTS", 54, 150, 150],
  ["d1a8a25449", "LAIA", 54, 80, 80],
  ["657175188c", "European Year of Cultural Heritage", 61, 150, 132],
  ["2c5d2b35e5", "ENCATC", 154, 225, 75],
  ["181b725ba0", "Cannes XR", 83, 137, 89],
  ["abe5f4d805", "MIRA", 68, 153, 122],
  ["c572501b49", "Studio 3", 88, 88, 23],
  ["eb95dc4f06", "Helsinki XR Center", 54, 150, 150],
  ["a58db031b4", "University for the Creative Arts", 84, 212, 137],
  ["45d16660c8", "Ars Electronica", 154, 266, 59],
  ["1d310c228f", "Garage Stories", 154, 271, 89],
  ["74a4de8b7c", "Fabbula", 154, 344, 97],
  ["933e0c5426", "Foro Cultural de Austria en Madrid", 154, 1000, 252],
  ["e4fc150d75", "Lemongrass", 127, 242, 103],
  ["b3387770cc", "Res Artis", 103, 250, 131],
  ["611e6b4d5f", "AIR TV", 54, 236, 236],
  ["c810f06fe0", "Universitat de Barcelona", 154, 216, 63],
  ["8fe62d2f6e", "La Biennale di Venezia", 70, 600, 460],
  ["newimages", "Forum des images · NewImages Festival", 101, 1000, 535],
  ["lumen", "The Lumen Prize for Digital Art", 108, 1000, 500],
  ["facc", "Fundació Antigues Caixes Catalanes · BBVA", 175, 903, 273],
  ["olea", "OLEA", 175, 1000, 184],
  ["icec", "Institut Català de les Empreses Culturals", 175, 569, 170],
  ["ministry", "Ministerio de Cultura y Deporte", 170, 1000, 318],
  ["llull", "Institut Ramon Llull", 154, 180, 51],
  ["aalto", "Aalto University Studios", 59, 89, 81],
  ["dash", "DASH", 54, 77, 77],
  ["ircam", "IRCAM", 55, 76, 75],
  ["pioneer", "Pioneer Works", 154, 172, 42],
  ["phi", "PHI", 146, 194, 72],
  ["karma", "Karma Lab", 60, 101, 91],
  ["uas", "Updated Art Studio", 76, 93, 66],
  ["gilles", "Cie Gilles Jobin", 57, 78, 74],
  ["upc", "Universitat Politècnica de Catalunya", 151, 151, 45],
  ["icub", "ICUB · Institut de Cultura", 154, 177, 55],
  ["mutek", "MUTEK", 88, 88, 41],
  ["aug", "AUG", 45, 47, 56],
  ["iiia", "IIIA · CSIC", 154, 192, 52],
  ["be-another", "BeAnotherLab", 154, 172, 45],
  ["cluster", "Clúster Audiovisual de Catalunya", 146, 159, 59],
  ["rca", "Royal College of Art", 84, 169, 108],
  ["offsite", "Off Site Project", 64, 84, 71]
 ],
 night:[
  ["meet", "MEET Digital Culture Center · Fondazione Cariplo", 210, 1000, 189],
  ["artificia", "ARTIFICIA", 154, 1000, 155],
  ["kpmg", "KPMG", 116, 163, 76],
  ["fcc", "Fundació Catalunya Cultura", 142, 210, 80],
  ["leonardo", "Leonardo / ISAST", 45, 67, 81],
  ["v2", "V2_", 70, 82, 63],
  ["galaxy", "Galaxy Network", 79, 105, 72],
  ["lavs", "LAVS · Laboratori d’Art Visual i Sonor", 83, 183, 119],
  ["harddisk", "Harddiskmuseum", 78, 142, 98],
  ["ub", "Universitat de Barcelona", 147, 183, 67],
  ["digatl", "DIGATL", 59, 88, 81],
  ["epica", "Fundació Èpica La Fura dels Baus", 68, 97, 77],
  ["ace", "Acción Cultural Española", 72, 100, 75],
  ["nubia", "NUBIA", 61, 140, 124],
  ["maeci", "Ministero degli Affari Esteri e della Cooperazione Internazionale", 96, 96, 35],
  ["icaa", "Ministerio de Cultura y Deporte · ICAA", 188, 257, 61],
  ["eurecat", "Eurecat · IMMENSIVA London–Barcelona 2024", 154, 162, 52],
  ["sensai", "SensAI Hackademy", 113, 191, 91],
  ["unity", "Unity", 119, 201, 91],
  ["meta", "Meta", 126, 212, 91],
  ["emil", "European Media and Immersion Lab", 154, 155, 54],
  ["xarxaprod", "Xarxaprod", 154, 184, 46]
 ],
};
function mountPartners(){
 const earlier=t('Past editions','Edicions anteriors','Ediciones anteriores');
 const allMarks=t('Show all logos','Mostra tots els logotips','Mostrar todos los logotipos');
 const scrollMarks=t('Scroll logos','Logotips en moviment','Logotipos en movimiento');
 function strip(items,cls=''){
   const images=items.map(([id,credit,size,w,h])=>
     `<img src="marks/${id}.webp" width="${w}" height="${h}" style="--width:${size}px" loading="lazy" decoding="async" alt="${esc(credit)}" title="${esc(credit)}">`).join('');
   const duration=items.reduce((sum,m)=>sum+m[2]+50,0)/(cls==='sponsors'?38:46);
   return `<div class="logoStrip ${cls}" style="--duration:${duration}s"><div class="ribbon"><div class="marks">${images}</div></div></div>`;
 }
 $('#credits').insertAdjacentHTML('afterend',`<section class="block" id="partners" aria-label="${partnersLabel}">
   <div class="by"><a href="https://www.espronceda.net/"><img src="media/espronceda.png" alt="Espronceda Institute of Art & Culture"></a>
     <button id="allMarks" class="chip" aria-pressed="false"></button></div>
   <div class="sponsorTitle">${tag('2026 &nbsp; / &nbsp; '+partnersLabel)}${read(expo,'IMMENSIVA Expo')}</div>
   ${strip(marks.featured,'sponsors')}
   <div class="sponsorTitle">${tag('2020 – 2025 &nbsp; / &nbsp; '+earlier)}</div>
   <div class="logos">${strip(marks.past.slice(0,24),'reverse')}${strip(marks.past.slice(24))}${strip(marks.night,'reverse darkMarks')}</div>
 </section>`);
 const panel=$('#partners'),button=$('#allMarks');
 for(const track of $$('.ribbon')){
   const copy=track.firstElementChild.cloneNode(true);
   copy.setAttribute('aria-hidden','true');
   copy.inert=true;
   track.append(copy);
 }
 function display(staticGrid){
   panel.classList.toggle('showMarks',staticGrid);
   button.setAttribute('aria-pressed',String(staticGrid));
   button.innerHTML=staticGrid?scrollMarks+' '+ico('play'):allMarks+' '+ico('expand');
 }
 display(false);
 button.onclick=()=>display(!panel.classList.contains('showMarks'));
 const visible=new IntersectionObserver(([entry])=>panel.classList.toggle('isVisible',entry.isIntersecting));
 visible.observe(panel);
}
