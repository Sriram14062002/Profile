

// DARK MODE
const toggle=document.getElementById("theme-toggle");
toggle.onclick=()=>{
document.body.classList.toggle("dark");
toggle.innerHTML=document.body.classList.contains("dark")
?'<i class="fas fa-sun"></i>'
:'<i class="fas fa-moon"></i>';
};

// CLICK BOUNCE EFFECT
document.querySelectorAll(".btn, .card, nav a").forEach(el=>{
el.addEventListener("click",()=>{
el.style.transform="scale(0.95)";
setTimeout(()=>el.style.transform="scale(1)",150);
});
});

// TYPING EFFECT
const words=["QA Engineer","Python Developer","Full Stack Developer"];
let i=0,j=0,current="",isDeleting=false;

function type(){
if(!isDeleting && j<=words[i].length){
current=words[i].substring(0,j++);
}
if(isDeleting && j>=0){
current=words[i].substring(0,j--);
}
document.querySelector(".typing").textContent=current;

if(j===words[i].length){isDeleting=true;}
if(j===0 && isDeleting){
isDeleting=false;
i=(i+1)%words.length;
}
setTimeout(type,isDeleting?60:120);
}
type();

// SCROLL REVEAL
window.addEventListener("scroll",()=>{
document.querySelectorAll(".reveal").forEach(el=>{
if(el.getBoundingClientRect().top<window.innerHeight-100){
el.classList.add("active");
}
});
});

// SKILL BARS
window.addEventListener("scroll",()=>{
document.querySelectorAll(".progress-bar").forEach(bar=>{
if(bar.getBoundingClientRect().top<window.innerHeight){
bar.style.width=bar.dataset.width;
}
});
});

// EMAILJS
(function(){emailjs.init("YOUR_PUBLIC_KEY");})();
document.getElementById("contact-form").addEventListener("submit",function(e){
e.preventDefault();
emailjs.sendForm("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",this)
.then(()=>{document.querySelector(".success-message").innerText="Message Sent Successfully!";this.reset();})
.catch(()=>alert("Failed to send message"));
});

// CERTIFICATION TILT
const certCards=document.querySelectorAll(".cert-card");

certCards.forEach(card=>{
card.addEventListener("mousemove",(e)=>{
const rect=card.getBoundingClientRect();
const x=e.clientX-rect.left;
const y=e.clientY-rect.top;
const centerX=rect.width/2;
const centerY=rect.height/2;
const rotateX=-(y-centerY)/15;
const rotateY=(x-centerX)/15;
card.style.transform=`rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
});
card.addEventListener("mouseleave",()=>{
card.style.transform="rotateX(0) rotateY(0) scale(1)";
});
});

/*BOTTOM*/

// CURSOR GLOW
const cursor=document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{
cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";
});

// MAGNETIC BUTTON EFFECT
document.querySelectorAll(".btn").forEach(btn=>{
btn.addEventListener("mousemove",(e)=>{
const rect=btn.getBoundingClientRect();
const x=e.clientX-rect.left-rect.width/2;
const y=e.clientY-rect.top-rect.height/2;
btn.style.transform=`translate(${x*0.15}px,${y*0.15}px)`;
});
btn.addEventListener("mouseleave",()=>{
btn.style.transform="translate(0,0)";
});
});

// PARTICLES BACKGROUND
const canvas=document.createElement("canvas");
canvas.id="particles";
document.body.appendChild(canvas);

const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];
for(let i=0;i<60;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2,
dx:(Math.random()-0.5)*0.5,
dy:(Math.random()-0.5)*0.5
});
}

function animateParticles(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach(p=>{
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fillStyle="rgba(56,189,248,0.5)";
ctx.fill();
p.x+=p.dx;
p.y+=p.dy;
});
requestAnimationFrame(animateParticles);
}
animateParticles();

// PAGE LOADER
window.addEventListener("load",()=>{
setTimeout(()=>{
document.getElementById("loader").style.opacity="0";
setTimeout(()=>document.getElementById("loader").style.display="none",500);
},800);
});

// SCROLL PROGRESS
window.addEventListener("scroll",()=>{
const scrollTop=document.documentElement.scrollTop;
const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;
const scrolled=(scrollTop/height)*100;
document.getElementById("progress-bar").style.width=scrolled+"%";
});

// SOUND HOVER EFFECT
const sound=document.getElementById("hoverSound");

document.querySelectorAll(".btn,.card,nav a").forEach(el=>{
el.addEventListener("mouseenter",()=>{
sound.currentTime=0;
sound.play();
});
});

// ADVANCED 3D TILT
document.querySelectorAll(".card").forEach(card=>{
card.addEventListener("mousemove",(e)=>{
const rect=card.getBoundingClientRect();
const x=e.clientX-rect.left;
const y=e.clientY-rect.top;
const centerX=rect.width/2;
const centerY=rect.height/2;
const rotateX=-(y-centerY)/20;
const rotateY=(x-centerX)/20;
card.style.transform=`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
card.addEventListener("mouseleave",()=>{
card.style.transform="rotateX(0) rotateY(0)";
});
});

// ===== MOUSE TRAIL PARTICLES =====
const trailCanvas=document.getElementById("trail");
const tctx=trailCanvas.getContext("2d");

trailCanvas.width=window.innerWidth;
trailCanvas.height=window.innerHeight;

let trailParticles=[];

document.addEventListener("mousemove",(e)=>{
trailParticles.push({
x:e.clientX,
y:e.clientY,
size:6,
life:30
});
});

function animateTrail(){
tctx.clearRect(0,0,trailCanvas.width,trailCanvas.height);

trailParticles.forEach((p,index)=>{
tctx.beginPath();
tctx.arc(p.x,p.y,p.size,0,Math.PI*2);
tctx.fillStyle="rgba(56,189,248,0.3)";
tctx.fill();

p.size*=0.95;
p.life--;

if(p.life<=0){
trailParticles.splice(index,1);
}
});

requestAnimationFrame(animateTrail);
}
animateTrail();

// ===== PARALLAX SCROLL =====
window.addEventListener("scroll",()=>{
const scrollY=window.scrollY;
document.querySelectorAll(".blob").forEach(blob=>{
blob.style.transform=`translateY(${scrollY*0.05}px)`;
});
});