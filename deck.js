const get=id=>document.getElementById(id);
const menu=get("menu"),links=get("links");
menu.onclick=()=>menu.setAttribute("aria-expanded",menu.getAttribute("aria-expanded")!=="true");
document.addEventListener("click",e=>{if(!menu.contains(e.target))menu.setAttribute("aria-expanded","false")});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){menu.setAttribute("aria-expanded","false");menu.focus()}});
const factors=[...document.querySelectorAll(".factor")];
const expand=get("expand");
function reflectFactors(){
 const open=factors.every(e=>e.open);
 expand.textContent=open?"طيّ كل الأمثلة":"عرض كل الأمثلة";
 expand.setAttribute("aria-expanded",String(open));
}
expand.onclick=()=>{
 const next=!factors.every(e=>e.open);
 factors.forEach(e=>e.open=next);
 reflectFactors();
};
factors.forEach(e=>e.addEventListener("toggle",reflectFactors));
const decisions=[
 [get("recommend").textContent,get("reason").textContent],
 ["راجع بديل اللبن","الكتالوج بيقول إن اللبن غير متاح. نراجع عبوة بديلة بنفس الحجم وسعرها، أو نجهّز مسودة من غير لبن. أي تعديل محتاج موافقة قبل النشر."],
 ["اقترح تأجيل النشر","الطلبات المتأخرة بتزيد والمندوبين مش متاحين دلوقتي. نراجع مع الفرع أقرب وقت يقدر يجهّز فيه الطلبات من غير تأخير، وبعدها نعدّل الجدول بموافقتك."],
 ["ارجع لصاحب قرار السعر","لو الجبنة زادت ١٠ جنيه، مجموع الأصناف يبقى ١٦٠. سعر الباقة ما يتغيّرش لوحده. نرجع للإدارة عشان تقرر تثبيت السعر أو تعديله، ونراجع الصورة والنص قبل النشر."]
];
const choices=document.querySelectorAll("#try button");
choices.forEach((b,i)=>b.onclick=()=>{
 choices.forEach(t=>t.setAttribute("aria-pressed",t===b));
 get("recommend").textContent=decisions[i][0];
 get("reason").textContent=decisions[i][1];
});
const milk=get("milk");
milk.onchange=()=>{
 get("milkAmount").textContent=milk.checked?"٥٠ جنيه":"مستبعد";
 get("total").textContent=milk.checked?"١٨٥ جنيه":"١٣٥ جنيه";
};
milk.onchange();
const approve=get("approve");
approve.onclick=()=>{
 const on=approve.getAttribute("aria-pressed")!=="true";
 approve.setAttribute("aria-pressed",String(on));
 approve.textContent=on?"رجّع المسودة":"جرّب اعتماد البوست";
 get("status").textContent=on?"اتجدول للخميس ٧ مساءً · محاكاة":"الخميس · ٧ مساءً";
};
const sales=get("sales"),format=new Intl.NumberFormat("ar-EG");
sales.oninput=()=>{
 const total=Number(sales.value),delta=total-11200;
 get("sold").textContent=format.format(total);
 sales.setAttribute("aria-valuetext",format.format(total)+" جنيه");
 get("soldBar").style.setProperty("--height",total/156.25+"%");
 get("diff").textContent=delta===0?"المبيعات زي المتوقع":format.format(Math.abs(delta))+" جنيه "+(delta>0?"فوق المتوقع":"أقل من المتوقع");
 get("advice").textContent=delta>0?"جرّب تكرار الباقة جمعة تانية عشان تتأكد إن الزيادة بتتكرر.":delta<0?"راجع توافر الأصناف والأسعار قبل ما تكرر الباقة.":"جرّب توقيت نشر مختلف وقارن النتيجة في جمعة مشابهة.";
};
sales.oninput();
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

