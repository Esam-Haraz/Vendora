const get=id=>document.getElementById(id);
const menu=get("menu"),links=get("links");
menu.onclick=()=>menu.setAttribute("aria-expanded",menu.getAttribute("aria-expanded")!=="true");
document.addEventListener("click",e=>{if(!menu.contains(e.target))menu.setAttribute("aria-expanded","false")});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){menu.setAttribute("aria-expanded","false");menu.focus()}});
const stories=[
 ["rain","شوربة عدس ليوم برد","عدس أصفر، جزر، بصل وعيش محمّص.","الصبح قبل المطر","عشان المقادير توصل قبل ما الجو يسوء."],
 ["sun","مشروبات ليوم حر","ليمون، نعناع، مياه وثلج.","مساء اليوم اللي قبله","عشان يبقى فيه وقت لتبريد المشروبات."],
 ["school","فطار جاهز للمدرسة","عيش فينو، جبنة، خيار وتفاح.","المساء قبل يوم الدراسة","عشان الأسرة تجهز الفطار من بالليل."]];
const picks=document.querySelectorAll(".picks button");
picks.forEach((b,i)=>b.onclick=()=>{
 picks.forEach(t=>t.setAttribute("aria-pressed",t===b));
 get("weather").firstElementChild.setAttribute("href","#"+stories[i][0]);
 ["idea","goods","when","why"].forEach((id,j)=>get(id).textContent=stories[i][j+1]);
 let paper=document.querySelector(".paper");paper.classList.remove("change");void paper.offsetWidth;paper.classList.add("change");
});
const levels=[
 ["تحليل واقتراح","أحلل المبيعات وأقترح توقيت وفكرة مناسبة. إنت تختار وتجهّز الحملة وتنشرها."],
 [get("mode").textContent,get("ability").textContent],
 ["تكرار بإذنك","أنفّذ الحملات المتكررة اللي حددت شروطها. لو الفكرة جديدة أو الشروط اتغيّرت، أرجع لك."],
 ["تدخّل عند الاستثناءات","أجهّز وأنشر حملات جديدة ضمن الخطة اللي وافقت عليها. أوقف أي جزء خارجها وأعرضه عليك."],
 ["إدارة مستقلة","أخطط للحملات وأنفّذها وأقيس النتائج وأطوّر الخطة الجاية داخل الحدود التجارية اللي حددتها."]];
const level=get("level");
level.oninput=()=>{
 let n=+level.value,[name,desc]=levels[n-1];
 get("mode").textContent=name;get("ability").textContent=desc;
 get("num").textContent="٠١٢٣٤٥"[n]+" من ٥";level.setAttribute("aria-valuetext",get("num").textContent+"، "+name);
};level.oninput();
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
if("IntersectionObserver" in window&&!reduce.matches){
 const show=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("wait");show.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll(".motion").forEach(e=>{e.classList.add("wait");show.observe(e)});
}
const scene=document.querySelector(".scene");
const nav=[...links.children],sections=nav.map(a=>document.querySelector(a.hash));
let frame;
function draw(){
 frame=null;
 const y=scrollY,top=scene.getBoundingClientRect().top;
 const part=Math.min(1,Math.max(0,y/(document.documentElement.scrollHeight-innerHeight)));
 const active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.42).pop();
 const end=get("tech").getBoundingClientRect().top<innerHeight*.42;
 nav.forEach((a,i)=>a.classList.toggle("active",!end&&active===sections[i]));
 get("progress").style.transform="scaleX("+part+")";
 scene.style.setProperty("--dy",reduce.matches?"0px":Math.min(32,Math.max(0,(innerHeight*.48-top)*.065))+"px");
 scene.style.setProperty("--turn",reduce.matches?"0deg":Math.min(y*.03,5)+"deg");
}
function queue(){if(!frame)frame=requestAnimationFrame(draw)}
addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);
document.addEventListener("toggle",queue,true);reduce.addEventListener("change",queue);draw();

