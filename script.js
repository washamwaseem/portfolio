"use strict";

/* YOUR ASSETS
   Put the media files named below in a folder called assets beside index.html.
   You can use other names by changing only the file strings here.
   The placeholders disappear automatically when the corresponding files exist.
   The site does not require any images or fonts to be uploaded for its interface.
*/
const ASSETS = "assets/";
const films = [
  {id:"missed-bus",title:"The Missed Bus",kind:"film",genre:"Short film · romance",role:"Screenwriter, director, filmmaker and lead actress",color:"#ffdb51",cover:"missed-bus-cover.jpg",video:"missed-bus.mp4",url:"",
    teaser:"A missed bus changes everything.",
    story:"A girl misses the bus on her way to a job opportunity. Instead of making it to the interview, she encounters a childhood friend. What looked like a lost opportunity turns into romance and a surprising new job.",
    drawing:"bus"},
  {id:"misread",title:"Sorry, I Misread Your Mind",kind:"film",genre:"Short film · speculative fiction",role:"Writer and director",color:"#ff9bc4",cover:"misread-cover.jpg",video:"misread.mp4",url:"",
    teaser:"What if you could hear what everyone was thinking?",
    story:"A man longs for the power to read minds. When his wish comes true, he discovers that thoughts mean very little on their own. What matters is what people choose to do with them.",
    drawing:"mind"},
  {id:"lost-among-us",title:"The Lost Among Us",kind:"film",genre:"Short film · Halloween horror",role:"Writer and director",color:"#9db5ff",cover:"lost-among-us-cover.jpg",video:"lost-among-us.mp4",url:"",
    teaser:"Someone turns up at a Halloween party. But who?",
    story:"Friends waiting for a guest at a Halloween party welcome a figure in a ghost costume. They take photographs together, until someone tells them their friend has died in an accident. When they turn around, the figure is gone.",
    drawing:"ghost"},
  {id:"girls-night-out",title:"Girls Night Out feat. Anarkali",kind:"animation",genre:"Animated short · everyday life",role:"Creator and animator",color:"#ffd181",cover:"girls-night-out-cover.jpg",video:"girls-night-out.mp4",url:"",
    teaser:"Two girls, chai, jhumkas and Anarkali.",
    story:"Two friends wander through Lahore's Anarkali Bazaar. Chai, earrings, samosas and shared laughter make a simple night out feel special. A short animated love letter to ordinary moments and friendship.",
    drawing:"chai"},
  {id:"cookie-saga",title:"Cookie Saga",kind:"animation",genre:"Animated comedy",role:"Scriptwriter and animator",color:"#bde570",cover:"cookie-saga-cover.jpg",video:"cookie-saga.mp4",url:"",
    teaser:"Do cookies go to heaven?",
    story:"A curious little cookie wonders what happens when cookies are dipped into tea. The other cookies warn of a terrible fate, but a big cookie discovers that the little one might have been right about cookie heaven after all.",
    drawing:"cookie"},
  {id:"main-character",title:"The Main Character",kind:"film",genre:"Experimental thesis film · in development",role:"Writer and director",color:"#fff0af",cover:"main-character-cover.jpg",video:"main-character.mp4",url:"",
    teaser:"There is always someone outside the frame.",
    story:"Musa is about to leave Pakistan. On his last day in Lahore, everyday encounters seem like a personal farewell, until the lives he has overlooked become visible. Documentary-style framing, narration and animation reveal different layers of experience. The camera widens from 1× to 0.5×, asking whose story the audience has been allowed to see.",
    drawing:"frame",inDevelopment:true},
  {id:"kya-sach-ho-tum",title:"Kya Sach Ho Tum",kind:"performance",genre:"Music video · performance",role:"On-screen appearance",color:"#f6a5b8",cover:"kya-sach-ho-tum-cover.jpg",video:"kya-sach-ho-tum.mp4",url:"",
    teaser:"This time, on the other side of the camera.",
    story:"An on-screen appearance in a music video. Performance is another way I explore the relationship between the camera, a story and its audience.",
    drawing:"screen"}
];
const gallery = [
  {title:"Social media campaign design",file:"social-post-01.jpg",color:"#ffdb49",type:"Social design"},
  {title:"Social media artwork",file:"social-post-02.jpg",color:"#ed8cb2",type:"Social design"},
  {title:"Campaign visual",file:"social-post-03.jpg",color:"#bde570",type:"Social design"},
  {title:"Media literacy poster",file:"poster-01.jpg",color:"#b8bfff",type:"Poster"},
  {title:"Poster design",file:"poster-02.jpg",color:"#ffdb49",type:"Poster"},
  {title:"Visual storytelling poster",file:"poster-03.jpg",color:"#ff9bc4",type:"Poster"},
  {title:"Brand identity / logo artwork",file:"identity-01.jpg",color:"#bde570",type:"Brand identity"},
  {title:"Music release cover artwork",file:"cover-art-01.jpg",color:"#ffc2a5",type:"Cover artwork"}
];
const rakhSteps = [
  {title:"Ideas & campaign direction",description:"I develop campaign concepts, storylines, visual direction, brand language and the content calendar. I plan how each collection should feel before the shoot even happens.",note:"it starts here!",media:[["rakh-concept-01.jpg","Campaign concept / moodboard"],["rakh-concept-02.jpg","Visual planning"]]},
  {title:"Pre-production & logistics",description:"I coordinate the logistics: finding and booking locations, arranging models and photographers, planning the shots, preparing the products and communicating with everyone involved.",note:"the very real chaos before the camera rolls",media:[["rakh-planning-01.jpg","Shoot planning"],["rakh-planning-02.jpg","Location or setup"]]},
  {title:"On the shoot",description:"I manage shoots from start to finish, directing visual treatment, working with the models and photographer, coordinating the set and keeping the images faithful to the campaign idea.",note:"lights, camera, a little chaos!",media:[["rakh-shoot-01.jpg","Behind the scenes"],["rakh-shoot-02.jpg","Direction on set"],["rakh-shoot-03.jpg","Photography / shoot"]],video:"rakh-bts.mp4"},
  {title:"Post-production & design",description:"I design the brand's visual social media presence, edit and refine the campaign's creative outputs, create product graphics, reels and other visual content, and carry the identity across formats.",note:"making the pieces feel like one story",media:[["rakh-edit-01.jpg","Final campaign design"],["rakh-edit-02.jpg","Post-production visual"]]},
  {title:"Launch & ongoing storytelling",description:"I plan pre-launch, launch and post-launch campaigns; write copy and captions, design posts, manage content schedules and website updates, and build the brand's ongoing social presence.",note:"launch day isn't the end :D",media:[["rakh-launch-01.jpg","Collection launch campaign"],["rakh-launch-02.jpg","Social media launch post"],["rakh-launch-03.jpg","Campaign continuation"]],video:"rakh-launch.mp4"}
];
const tools = [
  {id:"pr",name:"Premiere Pro",icon:"Pr",bg:"#00005b",fg:"#b7b9ff",description:"Video editing, building rhythm and crafting the final story."},
  {id:"ae",name:"After Effects",icon:"Ae",bg:"#00005b",fg:"#b7b9ff",description:"Motion graphics, animation, compositing and visual effects."},
  {id:"ps",name:"Photoshop",icon:"Ps",bg:"#001e36",fg:"#31a8ff",description:"Image editing, poster design and digital artwork."},
  {id:"ai",name:"Illustrator",icon:"Ai",bg:"#330000",fg:"#ff9a00",description:"Vector illustration, logo design and visual identities."},
  {id:"lr",name:"Lightroom",icon:"Lr",bg:"#001e36",fg:"#31a8ff",description:"Photo editing, colour grading and visual refinement."},
  {id:"canva",name:"Canva",bg:"linear-gradient(135deg,#00c4cc,#7655e8)",fg:"white",iconHtml:'<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="36" text-anchor="middle" fill="white" font-family="Brush Script MT,cursive" font-size="17" font-style="italic" font-weight="bold">Canva</text></svg>',description:"Social media graphics, presentations and creative visual design."},
  {id:"capcut",name:"CapCut",bg:"white",fg:"#111111",iconHtml:'<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 16h38v7L13 44v4h38v-7L13 20z"/><path d="M13 24l38 20M51 20L13 41"/></g></svg>',description:"Short-form video editing, reels and visual storytelling."},
  {id:"office",name:"Microsoft 365",bg:"white",fg:"#222",iconHtml:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="11" y="11" width="20" height="20" fill="#f25022"/><rect x="33" y="11" width="20" height="20" fill="#7fba00"/><rect x="11" y="33" width="20" height="20" fill="#00a4ef"/><rect x="33" y="33" width="20" height="20" fill="#ffb900"/></svg>',description:"Word, Excel and PowerPoint for documentation, research, planning and presentations."},
  {id:"html",name:"HTML",bg:"#e34f26",fg:"white",description:"Structuring websites and digital experiences."},
  {id:"css",name:"CSS",bg:"#1572b6",fg:"white",description:"Responsive layouts, typography, colour and animation."},
  {id:"js",name:"JavaScript",bg:"#f7df1e",fg:"#171b46",description:"Building interactive digital experiences."},
  {id:"github",name:"GitHub",icon:"GH",bg:"#24292f",fg:"white",description:"Managing website projects, version control and publishing with GitHub Pages."}
];
const shapes={
  bus:'<rect x="33" y="54" width="186" height="106" rx="13" fill="#fff8e8"/><path d="M45 70H204V114H45zM98 70v44M151 70v44M45 134h160"/><circle cx="75" cy="163" r="16" fill="#171b46"/><circle cx="181" cy="163" r="16" fill="#171b46"/><g transform="translate(267 128) scale(.75)"><use href="#stick"/></g><path d="M241 51q23-30 44 1-22 18-44-1z" fill="#ed4962"/>',
  mind:'<circle cx="106" cy="97" r="37" fill="#fff8e8"/><path d="M106 134v51M79 176l27-26 28 26M172 48q35-22 73 1 34 30 1 63l-39 1-31 24 11-27q-42-20-15-62z" fill="#fff8e8"/><text x="222" y="83" text-anchor="middle" stroke="none" fill="#ed4962" font-size="27" font-family="Caveat">what if?</text><use href="#star" transform="translate(64 43)"/>',
  ghost:'<path d="M106 174V88q0-51 54-51t54 51v86l-18-16-18 16-18-16-18 16-18-16z" fill="#fff8e8"/><circle cx="140" cy="87" r="6" fill="#171b46"/><circle cx="180" cy="87" r="6" fill="#171b46"/><ellipse cx="160" cy="111" rx="6" ry="9" fill="#171b46"/><path d="M55 53l-12 25m207-30 13 25M42 126l-14 8m265-10 13 9"/><use href="#star" transform="translate(256 160)"/>',
  chai:'<path d="M98 94h104v59q-1 37-51 37t-53-37z" fill="#fff8e8"/><path d="M202 107q50-6 40 30-6 14-40 14M112 81q-22-20 5-36M151 78q-20-17 9-39M187 83q-20-16 7-35M78 192h158"/><path d="M57 171l22-39 29 39zM239 185l22-39 29 39z" fill="#ed4962"/><use href="#star" transform="translate(52 60)"/>',
  cookie:'<circle cx="151" cy="109" r="67" fill="#d79c59"/><g fill="#703c35"><circle cx="125" cy="68" r="9"/><circle cx="186" cy="80" r="10"/><circle cx="114" cy="147" r="7"/><circle cx="189" cy="147" r="9"/><circle cx="149" cy="168" r="7"/></g><path d="M130 112h2M169 112h2M141 128q10 12 20 0M93 108l-36-12M204 108l37-12M125 170l-13 27M178 170l13 27"/><path d="M101 32q52-23 102 0-52 20-102 0z" fill="#ffdb49"/><use href="#star" transform="translate(263 58)"/>',
  frame:'<rect x="26" y="35" width="268" height="158" fill="#fff8e8"/><path d="M107 46h110v132H107z" stroke="#ed4962" stroke-dasharray="6 6" fill="none"/><use href="#stick" transform="translate(160 114) scale(.92)"/><use href="#stick" transform="translate(67 126) scale(.64)"/><use href="#stick" transform="translate(252 126) scale(.64)"/>',
  screen:'<rect x="45" y="35" width="230" height="150" rx="10" fill="#fff8e8"/><path d="M57 48h206v124H57zM140 185v24M180 185v24M114 209h92"/><use href="#stick" transform="translate(160 105) scale(.8)"/><path d="M85 77l18-10v26zM226 70l19 14-19 14z" fill="#ed4962"/>'
};
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function sketch(key){
  return '<svg viewBox="0 0 320 220" role="img" aria-label="Original hand-drawn project cover"><g fill="none" stroke="#171b46" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" filter="url(#rough)">'+shapes[key]+'</g></svg>';
}
function attachImage(container,filename,alt,hideFallback=true){
  if(!filename)return;
  const img=document.createElement("img");
  img.alt=alt;
  img.decoding="async";
  img.loading="lazy";
  img.hidden=true;
  img.onload=()=>{
    if(hideFallback){
      const f=container.querySelector(".asset-drawing,svg,.poster-placeholder");
      if(f)f.hidden=true;
    }
    img.hidden=false;
  };
  img.onerror=()=>img.remove();
  container.append(img);
  img.src=ASSETS+filename;
}
function element(tag,className,text){
  const e=document.createElement(tag);
  if(className)e.className=className;
  if(text)e.textContent=text;
  return e;
}

/* THE OPENING: a character walks into and out of the frame. */
$("#replay").addEventListener("click",()=>{
  const walker=$(".walker-track");
  walker.style.animation="none";
  void walker.getBoundingClientRect();
  walker.style.animation="";
  if(reduceMotion)walker.style.transform="translate(190px,410px)";
});

/* THREE PHASES: scroll navigation and little interactive drawings. */
const stageButtons=$$("[data-go]");
function markStage(id){
  stageButtons.forEach(b=>{b.classList.toggle("active",b.dataset.go===id);if(b.dataset.go===id)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current");});
}
stageButtons.forEach(b=>b.addEventListener("click",()=>{
  markStage(b.dataset.go);
  document.getElementById(b.dataset.go).scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});
}));
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(visible.length)markStage(visible[0].target.id);
  },{rootMargin:"-15% 0px -47% 0px",threshold:[0,.2,.5]});
  $$(".act").forEach(a=>observer.observe(a));
}
const ideas=[["what if?","A question is usually the beginning."],["a story!","Turn the observation into a story."],["a frame!","Imagine how the scene will look."],["a twist!","Find the moment that changes everything."],["let's make it!","Turn the scribbles into a production plan."]];
let idea=0;
$("#brainstorm").addEventListener("click",()=>{
  idea=(idea+1)%ideas.length;
  $("#idea-bubble text").textContent=ideas[idea][0];
  $("#idea-text").textContent=ideas[idea][1];
  const scene=$(".pre-scene");
  scene.classList.remove("drawing");
  void scene.getBoundingClientRect();
  scene.classList.add("drawing");
});
$("#roll-camera").addEventListener("click",()=>{
  const b=$("#roll-camera"),on=b.getAttribute("aria-pressed")!=="true";
  b.setAttribute("aria-pressed",String(on));
  b.textContent=on?"■ Cut!":"● Roll camera!";
  $(".film-scene").classList.toggle("recording",on);
  $("#rec-svg").textContent=on?"● REC":"STBY";
  $("#camera-text").textContent=on?"We're rolling!":"Ready for another take.";
});
$("#scrub").addEventListener("input",e=>{
  const t=Number(e.target.value)/100;
  $("#edit-playhead").setAttribute("d","M"+(102+436*t)+" 270v53");
  $("#edit-figure").setAttribute("transform","translate("+(t*100-50)+" 0)");
  $("#edit-sun").setAttribute("cx",String(468-120*t));
});
const grades=[["none","original colours"],["sepia(.35) saturate(1.4) contrast(1.03)","warm memory"],["hue-rotate(35deg) saturate(.64) brightness(.9)","cold and distant"],["grayscale(1) contrast(1.2)","monochrome"]];
let grade=0;
$("#grade-btn").addEventListener("click",()=>{
  grade=(grade+1)%grades.length;
  $("#editor-image").style.filter=grades[grade][0];
  $("#grade-name").textContent=grades[grade][1];
});

/* MEDIA VIEWERS: real video, audio and images, with graceful missing-file states. */
const dialog=$("#viewer"), viewerBody=$("#viewer-body");
let lastFocus=null;
function showViewer(title,meta,description,trigger){
  lastFocus=trigger;
  viewerBody.replaceChildren();
  viewerBody.append(element("span","chapter","a little closer look..."));
  const h=element("h2","",title);h.id="viewer-title";viewerBody.append(h);
  if(meta)viewerBody.append(element("p","viewer-meta",meta));
  if(description)viewerBody.append(element("p","viewer-copy",description));
  dialog.showModal();
  document.body.style.overflow="hidden";
  $("#close-viewer").focus();
}
function mediaNotice(message){
  const box=element("div","media-empty",message);
  box.append(element("p","","This media hasn't been added to the website yet."));
  return box;
}
function addMedia(type,file,container=viewerBody,alt="Creative work"){
  if(!file)return;
  const box=element("div","media-box");
  const media=document.createElement(type);
  let notice=mediaNotice(type==="video"?"The film goes here :)":type==="audio"?"A little something to listen to":"The artwork goes here :)");
  media.hidden=true;
  if(type==="img"){media.alt=alt;media.onload=loaded;}
  else{media.controls=true;media.preload="metadata";if(type==="video"){media.playsInline=true;media.setAttribute("playsinline","");}media.onloadedmetadata=loaded;}
  function loaded(){notice.remove();media.hidden=false;}
  media.onerror=()=>{media.remove();};
  box.append(notice,media);
  container.append(box);
  media.src=ASSETS+file;
}
function addLink(url,label,container=viewerBody){
  if(!url)return;
  const a=element("a","text-link",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";container.append(a);
}
function openFilm(f,button){
  showViewer(f.title,f.genre+"  /  "+f.role,f.story,button);
  if(f.inDevelopment){
    const note=element("p","viewer-caption","Still in pre-production, not a finished film.");
    viewerBody.append(note);
    const panels=element("div","storyboard-mini");
    panels.innerHTML='<div><svg viewBox="0 0 150 100"><rect x="5" y="5" width="140" height="90" fill="#fff8e8" stroke="#171b46"/><g stroke="#171b46" stroke-width="2" fill="none"><use href="#stick" transform="translate(75 50) scale(.64)"/></g></svg><span>1× — Musa seems to be the story.</span></div><div><svg viewBox="0 0 150 100"><rect x="5" y="5" width="140" height="90" fill="#fff8e8" stroke="#171b46"/><g stroke="#171b46" stroke-width="2" fill="none"><use href="#stick" transform="translate(75 50) scale(.62)"/><use href="#stick" transform="translate(30 55) scale(.48)"/><use href="#stick" transform="translate(120 55) scale(.48)"/></g></svg><span>0.5× — every person has a story.</span></div>';
    viewerBody.append(panels);
    // Display the optional storyboard PDF link only if it is accessible.
    const pdf=ASSETS+"main-character-storyboard.pdf";
    const thisViewer=viewerBody.querySelector("#viewer-title");
    if(location.protocol!=="file:")fetch(pdf,{method:"HEAD"}).then(r=>{if(r.ok&&dialog.open&&viewerBody.querySelector("#viewer-title")===thisViewer)addLink(pdf,"View the full storyboard ↗");}).catch(()=>{});

    addMedia("img","main-character-storyboard.jpg",viewerBody,"Storyboard sample from The Main Character");
  }else addMedia("video",f.video);
  addLink(f.url,"Watch the full project ↗");
}
function openArtwork(item,button){
  showViewer(item.title,item.type||"Rakh creative production","",button);
  addMedia("img",item.file||item.image,viewerBody,item.title);
}
$("#close-viewer").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener("close",()=>{
  viewerBody.querySelectorAll("video,audio").forEach(m=>m.pause());
  viewerBody.replaceChildren();
  document.body.style.overflow="";
  if(lastFocus)lastFocus.focus({preventScroll:true});
});

/* FILM REEL */
const projects=$("#projects");
function renderProjects(filter="all"){
  projects.replaceChildren();
  films.filter(f=>filter==="all"||filter===f.kind).forEach(f=>{
    const button=element("button","project-card");button.type="button";
    button.setAttribute("aria-label","Have a look at "+f.title);
    button.style.setProperty("--card-color",f.color);
    const cover=element("div","project-cover");cover.innerHTML=sketch(f.drawing);
    attachImage(cover,f.cover,f.title+" project cover");
    const play=element("span","play-doodle",f.inDevelopment?"✎":"▶");play.setAttribute("aria-hidden","true");cover.append(play);
    const info=element("div","project-info");
    info.append(element("span","project-tag",f.genre),element("h3","",f.title),element("p","",f.teaser),element("span","hand","Have a look! :D"));
    button.append(cover,info);button.addEventListener("click",()=>openFilm(f,button));
    projects.append(button);
  });
}
$$("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  $$("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  renderProjects(b.dataset.filter);
}));
renderProjects();

/* RAKH'S FULL CREATIVE WORKFLOW */
const steps=$("#rakh-steps"),rakhStage=$("#rakh-stage");
function showRakh(i){
  const s=rakhSteps[i];
  steps.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",String(j===i)));
  rakhStage.replaceChildren(element("span","chapter","STEP "+String(i+1).padStart(2,"0")+" / RAKH"),element("h3","",s.title),element("p","",s.description),element("span","hand",s.note));
  const collage=element("div","media-collage");
  s.media.forEach(([file,title])=>{
    const item=element("div","");
    const btn=element("button","asset-tile");btn.type="button";
    btn.setAttribute("aria-label","Look at "+title);
    const drawing=element("span","asset-drawing","✶ "+title+" ✶");
    btn.append(drawing);
    attachImage(btn,file,title);
    btn.addEventListener("click",()=>openArtwork({title,file,type:"Rakh / "+s.title},btn));
    item.append(btn,element("span","asset-caption",title));
    collage.append(item);
  });
  rakhStage.append(collage);
  if(s.video){
    const b=element("button","action-btn","Watch a little video! ▶");b.type="button";
    b.addEventListener("click",()=>{showViewer(s.title,"Rakh / video",s.description,b);addMedia("video",s.video);});
    rakhStage.append(b);
  }
}
rakhSteps.forEach((s,i)=>{
  const b=element("button","");b.type="button";b.setAttribute("aria-pressed","false");
  b.append(element("span","",String(i+1).padStart(2,"0")),document.createTextNode(s.title));
  b.addEventListener("click",()=>showRakh(i));steps.append(b);
});
showRakh(0);

/* POSTER WALL */
gallery.forEach(item=>{
  const b=element("button","poster");b.type="button";b.setAttribute("aria-label","Look at "+item.title);
  b.style.setProperty("--poster-color",item.color);
  const art=element("div","poster-art");
  art.append(element("span","poster-placeholder","✷ "+item.title+" ✷"));
  attachImage(art,item.file,item.title);
  b.append(art,element("div","poster-caption","Have a look! :D"));
  b.addEventListener("click",()=>openArtwork(item,b));$("#poster-wall").append(b);
});

/* SOFTWARE TOOLBOX: icon graphics are built in, not separate uploaded assets. */
function codeIcon(tool){
  if(tool.id==="js")return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="8" fill="#f7df1e"/><path d="M28 23v27q0 8-10 8-9 0-12-7l6-4q5 7 10 1V23zm8 26q5 5 11 3 4-3-2-6-15-4-15-14 0-15 18-13 7 1 11 7l-6 4q-6-7-12-3-3 3 5 6 15 5 13 15-3 16-21 9-5-2-8-6z" fill="#171b46"/></svg>';
  const letter=tool.id==="html"?"5":"CSS";
  return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="8" fill="'+tool.bg+'"/><path d="M10 8h44l-4 45-18 6-18-6z" fill="#fff" opacity=".18"/><path d="M18 16h28l-1 7H25l1 6h18l-2 19-10 5-10-5-1-6h7l1 2 3 1 4-2 1-7H20Z" fill="white"/><text x="32" y="54" font-size="8" text-anchor="middle" fill="'+tool.bg+'" font-family="Arial" font-weight="bold">'+letter+'</text></svg>';
}
const shelf=$("#tool-shelf");
function chooseTool(i){
  const t=tools[i];shelf.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
  $("#tool-note").replaceChildren(element("strong","",t.name),element("p","",t.description));
}
tools.forEach((t,i)=>{
  const b=element("button","tool");b.type="button";b.setAttribute("aria-pressed","false");
  const icon=element("span","tool-icon "+(t.icon?"adobe":"code"));
  icon.style.background=t.bg;icon.style.color=t.fg;icon.setAttribute("aria-hidden","true");
 if(t.iconHtml) icon.innerHTML = t.iconHtml;
else if(t.icon) icon.textContent = t.icon;
else icon.innerHTML = codeIcon(t);
  b.append(icon,element("span","",t.name));b.addEventListener("click",()=>chooseTool(i));shelf.append(b);
});
chooseTool(0);

/* Optional: add your own narration / audio work here. This only appears if the file loads. */
const ownAudio=document.createElement("audio");
ownAudio.preload="metadata";ownAudio.src=ASSETS+"my-voice.mp3";ownAudio.controls=true;
ownAudio.onloadedmetadata=()=>{
  const box=element("div","tool-note");
  box.append(element("span","hand","A little note from me :)"),ownAudio);
  box.style.marginTop="18px";ownAudio.style.width="100%";
  $("#about").after(box);
};
