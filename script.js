"use strict";
/* Add the actual direct video / project URLs below before sharing with the jury.
   Leave blank when not available, so no dead links are created. */
const links = {
  main: "", girls: "", bus: "", sorry: "", rakh: ""
};
const drawings = {
  concept: '<path d="M73 38H207V169H73Z M84 58H193M84 72H180M84 86H190M84 118H190M84 132H164M84 146H186"/><path d="M230 31l47 47-16 16-47-47zM214 47l-12-25 28 9"/><circle cx="142" cy="105" r="13"/><path d="M32 180Q150 206 289 180"/>',
  shoot: '<rect x="43" y="62" width="142" height="90" rx="6"/><path d="M185 90l57-30v94l-57-29zM85 152l-25 52M142 152l28 52M113 152v55"/><circle cx="89" cy="45" r="24"/><circle cx="150" cy="45" r="24"/><path d="M40 31q90-25 180 0"/>',
  edit: '<rect x="26" y="27" width="268" height="175" rx="4"/><rect x="39" y="39" width="242" height="85"/><path d="M44 150h230M44 173h230M165 128v65"/><rect x="50" y="133" width="64" height="15"/><rect x="117" y="133" width="86" height="15"/><rect x="207" y="133" width="62" height="15"/><path d="M48 187l12-9 10 10 13-12 12 9 12-10 10 10 15-11 15 11 14-8 15 12 14-12 11 9 12-10 12 12 13-9 13 8"/>',
  main: '<rect x="20" y="29" width="280" height="155"/><rect x="105" y="44" width="110" height="125" stroke-dasharray="5 4"/><g fill="#a83c30" stroke="#272820"><circle cx="160" cy="84" r="18"/></g><path d="M160 103v38l-18 37M160 141l18 37M138 128l22-18 22 18"/><g opacity=".6"><circle cx="56" cy="100" r="11"/><path d="M56 111v33l-12 25M56 144l12 25"/><circle cx="264" cy="100" r="11"/><path d="M264 111v33l-12 25M264 144l12 25"/></g>',
  girls: '<path d="M24 178H296M50 178V72H104V178M220 178V62H279V178M116 178V44H208V178M122 62H201M130 88H151V110H130Z M166 88H187V110H166Z"/><path d="M40 63l38-24 38 24M212 53l37-24 37 24"/><circle cx="135" cy="130" r="10"/><path d="M135 141v21l-10 16M135 162l10 16M123 151l12-7 12 7"/><circle cx="180" cy="130" r="10"/><path d="M180 141v21l-10 16M180 162l10 16M168 151l12-7 12 7"/><path d="M61 118h32l-5 14H67zM67 111q-6-9 2-15M78 110q-6-9 2-15"/>',
  bus: '<rect x="25" y="55" width="185" height="111" rx="12"/><path d="M39 72H190V121H39Z M89 72v49M139 72v49M210 135H25"/><circle cx="66" cy="168" r="19" fill="#36382d"/><circle cx="168" cy="168" r="19" fill="#36382d"/><path d="M258 57v119M239 57h40v21h-40zM240 155h39M236 155v20M272 155v20M22 190h277"/>',
  sorry: '<path d="M37 40h105v69H82l-20 22 4-22H37zM178 82h105v69h-36l5 22-25-22h-49z"/><path d="M53 59h73M53 73h60M53 86h70M194 102h71M194 116h49M194 129h61M144 62l26-19M151 81l21 3M140 100l23 23"/>',
  rakh: '<path d="M160 30l-36 16-52 25 24 42 24-14v100h80V99l24 14 24-42-52-25-36-16z"/><path d="M124 46q36 42 72 0M127 188h66M149 102h22v22h-22zM38 35l32 10M250 40l27-12M43 164l25-5M253 155l25 8"/>'
};
function sketch(key, label="Concept illustration"){
  return '<svg viewBox="0 0 320 220" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#292c24" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+drawings[key]+'</g></svg>';
}
const phases = [
 {name:"Pre-production", title:"An observation becomes a story.", text:"I begin with a question, then develop it through writing, research and visual experimentation. A story needs a form as well as a subject.", list:["Concept development, screenwriting and research","Visual language, mood boards and storyboards","Shot lists, planning, and location decisions"], art:"concept", note:"Start with what you notice."},
 {name:"Production", title:"Make the idea tangible.", text:"Production is where an idea meets real people, spaces and practical constraints. I work with performers and collaborators while keeping the visual intention in view.", list:["Directing and visual composition","Photography, video and mixed-media production","Creative coordination and model / collaborator communication"], art:"shoot", note:"Make room for what happens in the frame."},
 {name:"Post-production", title:"The story finds its rhythm.", text:"I use editing, animation and visual design to build meaning from material. The final sequence becomes an opportunity to test the idea from the audience's perspective.", list:["Editing, motion graphics and animation","Rotoscoping, cut-out and stop-motion techniques","Colour, visual storytelling and release strategy"], art:"edit", note:"Sometimes a cut changes everything."}
];
let currentPhase=0;
const tabs=[...document.querySelectorAll('[role="tab"]')];
function showPhase(i,focus=false){
  currentPhase=(i+phases.length)%phases.length;
  const item=phases[currentPhase], n=String(currentPhase+1).padStart(2,"0");
  tabs.forEach((tab,k)=>{
    tab.setAttribute("aria-selected",String(k===currentPhase));
    tab.tabIndex=k===currentPhase?0:-1;
  });
  document.getElementById("phase").setAttribute("aria-labelledby",tabs[currentPhase].id);
  document.querySelector(".mini-label").textContent="PROCESS SKETCH / "+n;
  document.getElementById("phase-count").textContent=n+" / "+item.name.toUpperCase();
  document.getElementById("phase-title").textContent=item.title;
  document.getElementById("phase-text").textContent=item.text;
  document.getElementById("phase-note").textContent=item.note;
  document.getElementById("phase-drawing").innerHTML=sketch(item.art,"Sketch illustrating "+item.name);
  const list=document.getElementById("phase-list");
  list.replaceChildren(...item.list.map(text=>{const li=document.createElement("li");li.textContent=text;return li;}));
  document.getElementById("page-number").textContent=(currentPhase+1)+" / "+phases.length;
  if(focus){tabs[currentPhase].focus();tabs[currentPhase].scrollIntoView({block:"nearest",inline:"nearest"});}
}
tabs.forEach((tab,i)=>{
  tab.addEventListener("click",()=>showPhase(i));
  tab.addEventListener("keydown",e=>{
    if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){
      e.preventDefault();showPhase(e.key==="Home"?0:e.key==="End"?phases.length-1:currentPhase+(e.key==="ArrowRight"?1:-1),true);
    }
  });
});
document.getElementById("previous").addEventListener("click",()=>showPhase(currentPhase-1));
document.getElementById("next").addEventListener("click",()=>showPhase(currentPhase+1));
showPhase(0);
const projects=[
 {id:"main", title:"The Main Character", category:"film", tag:"Experimental film · in development", role:"Writer / director", date:"2026–2027", short:"A psychological film about perspective, egocentrism and the stories outside the frame.", description:"Musa spends his last day in Lahore before leaving Pakistan, interpreting ordinary encounters as personal farewells. The story gradually reveals the independent lives of the people around him.", process:"The project combines documentary-style framing for outward behaviour, narration for private interpretation, and animation for inner feeling. The shift from a 1× to a 0.5× frame changes whose story is visible.", evidence:"Pre-production concept, screenplay development, 98 planned shot/edit beats and storyboard. The film is not yet completed.", color:"#d8ccb3"},
 {id:"girls", title:"Girls Night Out feat. Anarkali", category:"animation", tag:"Animation · coursework", role:"Creator", date:"2026", short:"An animated exploration of friendship and the everyday charm of Anarkali, Lahore.", description:"A short animated assignment following two friends through Anarkali: chai, jhumkas, samosas and ordinary moments of companionship.", process:"Hand-drawn visual storytelling, storyboard development, sequential imagery and a deliberately playful local visual identity.", evidence:"Completed coursework. The sketch shown is an illustrative cover, not a still from the animation.", color:"#d9bd82"},
 {id:"bus", title:"The Missed Bus", category:"film", tag:"Original short film", role:"Filmmaking / creative work", date:"", short:"An original short film from my filmmaking practice.", description:"An original short film in my selected filmography.", process:"Part of my practice in original screenwriting, filmmaking and visual storytelling.", evidence:"Direct viewing link and exact project credits should be added before the formal application.", color:"#bfc6ac"},
 {id:"sorry", title:"Sorry, I Misread Your Mind", category:"film", tag:"Original short film", role:"Filmmaking / creative work", date:"", short:"An original short film from my filmmaking practice.", description:"An original short film in my selected filmography.", process:"Part of my practice in original screenwriting, filmmaking and visual storytelling.", evidence:"Direct viewing link and exact project credits should be added before the formal application.", color:"#dfb8a5"},
 {id:"rakh", title:"Basant Hours — Rakh", category:"campaign", tag:"Campaign · creative direction", role:"Independent marketing & creative lead", date:"2026", short:"Nostalgia translated into visual storytelling for a Pakistani streetwear collection.", description:"A campaign concept centred on the nostalgic experience of Basant, rooftop gatherings and kites, reflected in a hoodie and its campaign imagery.", process:"Creative direction, planning and coordinating shoots, social content, visual design and storytelling for Rakh. The wider role includes training marketing and design interns.", evidence:"Rakh's public social profile is available below. Add the direct link to the specific campaign asset for DIGICREA.", color:"#c6b6a4"}
];
const grid=document.getElementById("projects"),dialog=document.getElementById("project-dialog");
let lastFocused=null, activeFilter="all";
function renderProjects(filter="all"){
  activeFilter=filter;grid.replaceChildren();
  projects.forEach((item,index)=>{
    if(filter!=="all"&&item.category!==filter)return;
    const card=document.createElement("button");card.type="button";card.className="project";
    card.setAttribute("aria-label","Open project: "+item.title);
    card.innerHTML='<div class="project-art" style="background:'+item.color+'">'+sketch(item.id,item.title+" illustrated cover")+'<span class="project-number">'+String(index+1).padStart(2,"0")+'</span></div><div class="project-info"><span class="project-tag">'+item.tag+'</span><h3>'+item.title+'</h3><p>'+item.short+'</p><span class="open-note">OPEN CASE FILE ↗</span></div>';
    card.addEventListener("click",()=>openProject(index,card));grid.append(card);
  });
}
function openProject(index,trigger){
  const item=projects[index];lastFocused=trigger;
  const body=document.getElementById("modal-content");
  body.innerHTML='<span class="eyebrow">CASE FILE / '+String(index+1).padStart(2,"0")+'</span><h2 id="modal-title">'+item.title+'</h2><div class="modal-facts"><span>'+item.role+'</span><span>'+item.tag+'</span>'+(item.date?'<span>'+item.date+'</span>':'')+'</div><p>'+item.description+'</p><h3>Approach</h3><p>'+item.process+'</p><h3>Evidence</h3><p>'+item.evidence+'</p>';
  if(item.id==="main"){
    body.append(document.getElementById("storyboard-template").content.cloneNode(true));
    const jump=document.createElement("a");jump.className="modal-link";jump.href="#experiment";jump.textContent="Try the framing experiment ↓";jump.addEventListener("click",()=>dialog.close());body.append(jump);
  }else{
    const art=document.createElement("div");art.className="modal-art";art.style.background=item.color;art.innerHTML=sketch(item.id,"Illustrated project cover");body.append(art);
  }
  function addLink(href,label){const a=document.createElement("a");a.href=href;a.className="modal-link";a.textContent=label;a.target="_blank";a.rel="noopener noreferrer";body.append(a);}
  if(links[item.id])addLink(links[item.id],"View project ↗");
  if(item.id==="rakh")addLink("https://www.instagram.com/rakhofficial.pk","Rakh's official Instagram ↗");
  dialog.showModal();document.body.style.overflow="hidden";dialog.querySelector(".close").focus();
}
dialog.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener("close",()=>{document.body.style.overflow="";lastFocused?.focus({preventScroll:true});});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>{const selected=b===btn;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});
  renderProjects(btn.dataset.filter);
}));
renderProjects(activeFilter);
document.querySelectorAll("[data-lens]").forEach(btn=>btn.addEventListener("click",()=>{
  const wide=btn.dataset.lens==="wide";
  document.querySelectorAll("[data-lens]").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
  document.getElementById("viewfinder").classList.toggle("wide",wide);
  document.getElementById("lens-caption").textContent=wide?"The wider frame reveals other people and other stories. Musa is one among many.":"The frame seems to belong to Musa. We see what he believes matters.";
}));
