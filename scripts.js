const text=["Developer 💻","Cloud Engineer ☁️","AI Learner 🤖"];
let i=0,j=0,del=false;

function type(){
 let cur=text[i];
 if(!del){
  document.getElementById("typing").innerText=cur.substring(0,j++);
  if(j>cur.length){del=true;setTimeout(type,1000);return;}
 } else {
  document.getElementById("typing").innerText=cur.substring(0,j--);
  if(j<0){del=false;i=(i+1)%text.length;}
 }
 setTimeout(type,100);
}
type();

/* FIXED SCROLL ANIMATION */
const sections = document.querySelectorAll("section");

function showSections() {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      sec.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showSections);
window.addEventListener("load", showSections); // 🔥 IMPORTANT