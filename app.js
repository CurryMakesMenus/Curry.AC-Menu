const pages = ["home","bot","items","guides","settings"];
const names = {home:"DASHBOARD",bot:"CURRY BOT",items:"ITEM CATALOG",guides:"VR GUIDES",settings:"SETTINGS"};
const catalog = [
  {name:"Red Crowbar",icon:"🪝",type:"Tool"},
  {name:"Flashlight",icon:"🔦",type:"Utility"},
  {name:"Blue Crowbar",icon:"🪝",type:"Tool"},
  {name:"Medkit",icon:"🧰",type:"Utility"},
  {name:"Toy Hammer",icon:"🔨",type:"Tool"},
  {name:"Golden Key",icon:"🗝️",type:"Collectible"},
  {name:"Lantern",icon:"🏮",type:"Utility"},
  {name:"Radio",icon:"📻",type:"Utility"},
  {name:"Red Balloon",icon:"🎈",type:"Collectible"}
];
let spawned = [];
const $ = id => document.getElementById(id);

function showPage(page){
  if(!pages.includes(page)) return;
  document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id==="page-"+page));
  document.querySelectorAll(".nav").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  $("crumb").textContent=names[page];
  $("sidebar").classList.remove("open");
}
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.page)));
document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.go)));
$("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));

function addMessage(text,who="bot"){
  const div=document.createElement("div");
  div.className="message "+(who==="user"?"user-message":"bot-message");
  const label=document.createElement("b"); label.textContent=who==="user"?"YOU":"CURRY BOT";
  const p=document.createElement("p"); p.textContent=text;
  div.append(label,p); $("chatLog").appendChild(div); $("chatLog").scrollTop=$("chatLog").scrollHeight;
}
function renderSpawned(){
  $("homeCount").textContent=spawned.length;
  const list=$("spawnedList"); list.replaceChildren();
  if(!spawned.length){const empty=document.createElement("div");empty.className="empty";empty.innerHTML="No simulated items yet.<br>Send a spawn command to add one.";list.appendChild(empty);return;}
  spawned.forEach((item,index)=>{
    const row=document.createElement("div");row.className="spawn-item";
    const icon=document.createElement("div");icon.className="item-icon";icon.textContent=item.icon;
    const info=document.createElement("div");const b=document.createElement("b");b.textContent=item.name;const small=document.createElement("small");small.textContent="LOCAL SIMULATED ITEM";info.append(b,small);
    const remove=document.createElement("button");remove.textContent="REMOVE";remove.setAttribute("aria-label","Remove "+item.name);remove.addEventListener("click",()=>{spawned.splice(index,1);renderSpawned();});
    row.append(icon,info,remove);list.appendChild(row);
  });
}
function spawn(name){
  const normalized=name.toLowerCase().trim();
  const found=catalog.find(item=>item.name.toLowerCase()===normalized || item.name.toLowerCase().includes(normalized));
  if(!found) return false;
  spawned.push(found);renderSpawned();return true;
}
function handleCommand(raw){
  const command=raw.trim();if(!command)return;
  addMessage(command,"user");
  const lower=command.toLowerCase();
  if(lower.startsWith("spawn ")){
    const requested=lower.slice(6).replace(/^a\s+/,"").trim();
    const match=catalog.find(item=>item.name.toLowerCase()===requested || item.name.toLowerCase().includes(requested));
    if(match && spawn(match.name)) addMessage("Added "+match.name+" to the website's simulated item list. This is only a local demo, not an in-game spawn.");
    else addMessage("I couldn't find that item in the demo catalog. Open Item catalog to see available items.");
  }else if(lower==="list items"||lower==="show items"){
    addMessage(spawned.length?"Currently simulated: "+spawned.map(x=>x.name).join(", "):"There are no simulated items yet. Try: spawn flashlight.");
  }else if(lower==="clear items"||lower==="clear all"){
    spawned=[];renderSpawned();addMessage("Cleared all simulated items from this browser session.");
  }else if(lower==="help"||lower==="commands"){
    addMessage("Commands: spawn [item name], list items, clear items, and help. Example: spawn red crowbar.");
  }else addMessage("I can help with the demo commands. Try “help” or “spawn red crowbar”.");
}
$("commandForm").addEventListener("submit",e=>{e.preventDefault();handleCommand($("commandInput").value);$("commandInput").value="";$("commandInput").focus();});
document.querySelectorAll("[data-command]").forEach(btn=>btn.addEventListener("click",()=>handleCommand(btn.dataset.command)));
$("clearItems").addEventListener("click",()=>{spawned=[];renderSpawned();addMessage("All simulated items cleared.");});
function renderCatalog(filter=""){
  const grid=$("catalogGrid");grid.replaceChildren();
  catalog.filter(item=>item.name.toLowerCase().includes(filter.toLowerCase())).forEach(item=>{
    const card=document.createElement("article");card.className="catalog-item";
    const icon=document.createElement("div");icon.className="item-icon";icon.textContent=item.icon;
    const title=document.createElement("b");title.textContent=item.name;
    const type=document.createElement("small");type.textContent=item.type;
    const button=document.createElement("button");button.textContent="ADD TO SIMULATOR";button.addEventListener("click",()=>{spawn(item.name);addMessage("Added "+item.name+" from the catalog to the local simulator.");});
    card.append(icon,title,type,button);grid.appendChild(card);
  });
  if(!grid.children.length){const empty=document.createElement("p");empty.className="empty";empty.textContent="No matching demo items.";grid.appendChild(empty);}
}
$("itemSearch").addEventListener("input",e=>renderCatalog(e.target.value));
$("saveSettings").addEventListener("click",()=>{localStorage.setItem("curryDisplayName",$("displayName").value.trim());$("saveStatus").textContent="Saved on this device.";});
$("displayName").value=localStorage.getItem("curryDisplayName")||"";
$("year").textContent=new Date().getFullYear();
renderCatalog();renderSpawned();