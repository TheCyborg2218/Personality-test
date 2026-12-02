const questions = [
 {id:"q1",g:1,t:"c",p:"A problem appears with absolutely no instructions. Your first move?",o:["Research until I understand the entire situation.","Try things until something works.","Ask someone, then probably research anyway.","Stare at it until it becomes tomorrow."]},
 {id:"q2",g:1,t:"c",p:"In a group project, which role do you naturally become?",o:["The organiser with the spreadsheet.","The researcher who finds 14 sources.","The idea person who keeps changing the concept.","The quiet fixer who prevents a small disaster."]},
 {id:"q3",g:1,t:"c",p:"A plan changes at the last minute. What happens inside your head?",o:["New plan. Immediately. I have contingencies.","Mild irritation, then adaptation.","I need a moment to update the mental paperwork.","The plan was more of a suggestion anyway."]},
 {id:"q4",g:1,t:"c",p:"Your deadline is in three days. Your relationship with the task is…",o:["Already halfway done.","I have a schedule and a backup schedule.","We are currently avoiding eye contact.","I work best when the clock starts making threats."]},
 {id:"q5",g:1,t:"c",p:"Someone says, “Can I ask you a quick question?”",o:["Sure. What is it?","Define “quick.”","I already suspect this will become a side quest.","I say yes and mentally clear my afternoon."]},
 {id:"q6",g:1,t:"c",p:"Your ideal social setting is closest to…",o:["A small group with actual conversation.","A busy place where I can drift between people.","One person I can talk to for six hours.","Home, with the option to leave home."]},
 {id:"q7",g:2,t:"text",p:"What is your favourite animal?",ph:"Animal name",req:true,h:"No need to justify your suspicious loyalty to the capybara."},
 {id:"q8",g:2,t:"text",p:"Why that animal? Or what does it have going for it?",ph:"A few words are enough",h:"Optional. We are looking for clues, not a wildlife dissertation.",max:300},
 {id:"q9",g:2,t:"area",p:"Paste 3–8 recent search queries you are comfortable sharing.",ph:"e.g. why do old buildings have tiny doors\nhow long does rice last\nweirdest moth in Canada",h:"Optional. Do not include names, addresses, private messages, medical questions, account details or anything you would not want sent to an AI service.",max:1600},
 {id:"q10",g:2,t:"c",p:"Choose the meme energy most representative of your usual operating system.",o:["A cat looking deeply disappointed.","A raccoon caught where it should not be.","A person explaining something with 46 tabs open.","A dog calmly watching a situation get worse."]},
 {id:"q11",g:2,t:"text",p:"Name or describe a specific meme you keep coming back to.",ph:"Meme template or description",h:"Optional. Keep it short and don't paste private conversations.",max:300},
 {id:"q12",g:2,t:"c",p:"How many browser tabs are open right now?",o:["1–5. I know what every one is for.","6–15. A controlled ecosystem.","16–40. I can explain most of them.","I refuse to disclose the situation."]},
 {id:"q13",g:2,t:"c",p:"Your notes app is best described as…",o:["A carefully maintained knowledge base.","Lists, reminders and plans I actually use.","Fragments of ideas with no known origin.","A digital landfill containing vital documents."]},
 {id:"q14",g:3,t:"c",p:"You have an unexpected free hour. What are you most likely to do?",o:["Get one useful thing done.","Fall into a research rabbit hole.","Message someone or go find people.","Start a hobby-related task and forget the hour exists."]},
 {id:"q15",g:3,t:"c",p:"Which purchase is most likely to convince you to spend money?",o:["Something practical that solves an irritation.","A tool or gadget for a niche interest.","Something that makes an everyday task nicer.","A completely unnecessary object with excellent vibes."]},
 {id:"q16",g:3,t:"c",p:"When you get interested in a new subject, you usually…",o:["Learn the basics and move on.","Research it until I could give a presentation.","Buy or borrow something related to it.","Tell someone about it before they can escape."]},
 {id:"q17",g:3,t:"c",p:"You spot a shopping cart abandoned in the middle of a forest. Your response?",o:["Wonder how it got there and investigate safely.","Take a picture. This is now evidence.","Assume it has a story and invent three possibilities.","Keep walking. The forest has enough going on."]},
 {id:"q18",g:3,t:"c",p:"A friend texts, “We need to talk.” You…",o:["Ask what about. Directly.","Review recent events like a detective.","Assume it is probably fine, but prepare anyway.","Reply with “???” and wait for the plot."]},
 {id:"q19",g:3,t:"c",p:"Pick a completely useless superpower.",o:["Know when a microwave has one second left.","Always find the end of tangled cables.","Summon one perfectly ripe avocado per week.","Know the name of every dog you pass."]},
 {id:"q20",g:3,t:"c",p:"What should this report gently roast you for?",o:["Overthinking absolutely everything.","Being curious at deeply inconvenient times.","Having too many simultaneous interests.","Making a plan and immediately negotiating with it."]}
];
const targets={1:document.querySelector("#group-one"),2:document.querySelector("#group-two"),3:document.querySelector("#group-three")};
const form=document.querySelector("#quizForm"),progressFill=document.querySelector("#progressFill"),progressLabel=document.querySelector("#progressLabel"),progressTrack=document.querySelector("#progressTrack"),submitBtn=document.querySelector("#submitBtn"),errorBox=document.querySelector("#errorBox"),loadingBox=document.querySelector("#loadingBox"),resultBox=document.querySelector("#result");
let reportText="";
function addQuestion(q,i){
 const card=document.createElement("section");card.className="question";card.dataset.id=q.id;
 const top=document.createElement("div");top.className="qtop";
 const num=document.createElement("span");num.className="qnum";num.textContent="Q"+String(i+1).padStart(2,"0");
 const title=document.createElement("div");title.className="qtitle";title.textContent=q.p;top.append(num,title);card.append(top);
 if(q.h){const hint=document.createElement("p");hint.className="qhint";hint.textContent=q.h;card.append(hint);}
 if(q.t==="c"){
  const grid=document.createElement("div");grid.className="options";
  q.o.forEach((v)=>{const label=document.createElement("label");label.className="option";const input=document.createElement("input");input.type="radio";input.name=q.id;input.value=v;input.required=true;input.addEventListener("change",progress);const span=document.createElement("span");span.textContent=v;label.append(input,span);grid.append(label);});card.append(grid);
 }else{
  const input=document.createElement(q.t==="area"?"textarea":"input");if(q.t==="text")input.type="text";input.className=q.t==="area"?"":"text-input";input.name=q.id;input.placeholder=q.ph||"";input.maxLength=q.max||250;input.required=!!q.req;input.autocomplete="off";input.addEventListener("input",progress);card.append(input);
  const meta=document.createElement("div");meta.className="field-meta";const a=document.createElement("span"),b=document.createElement("span");a.textContent=q.req?"Required":"Optional · skip if you prefer";b.textContent=(q.max||250)+" character limit";meta.append(a,b);card.append(meta);
 }return card;
}
questions.forEach((q,i)=>targets[q.g].append(addQuestion(q,i)));
function answer(q){const card=document.querySelector('[data-id="'+q.id+'"]');if(q.t==="c")return card.querySelector('input[name="'+q.id+'"]:checked')?.value||"";return card.querySelector('[name="'+q.id+'"]').value.trim();}
function progress(){const n=questions.filter(q=>!!answer(q)).length;progressLabel.textContent=n+" / 20 answered";progressFill.style.width=(n/20*100)+"%";progressTrack.setAttribute("aria-valuenow",String(n));}
function error(message){errorBox.textContent=message;errorBox.style.display="block";errorBox.scrollIntoView({behavior:"smooth",block:"center"});}
function list(id,items){const ul=document.getElementById(id);ul.replaceChildren();(Array.isArray(items)?items:[]).slice(0,8).forEach(v=>{const li=document.createElement("li");li.textContent=String(v);ul.append(li);});}
function render(r){
 document.querySelector("#resultTitle").textContent=r.title||"The results are inconclusive";
 document.querySelector("#resultSubtitle").textContent=r.subtitle||"";
 document.querySelector("#classificationTitle").textContent=r.classification||"The classification";
 document.querySelector("#openingRead").textContent=r.opening_read||"";
 list("observations",r.observations);list("strengths",r.strengths);list("glitches",r.glitches);
 document.querySelector("#prediction").textContent=r.oddly_specific_prediction||"";
 document.querySelector("#verdict").textContent=r.final_verdict||"";
 document.querySelector("#evidenceNote").textContent=r.evidence_note||"Entertainment only. No scientific authority whatsoever.";
 reportText=[r.title,r.subtitle,r.classification,r.opening_read,"FINDINGS",...(r.observations||[]),"STRENGTHS",...(r.strengths||[]),"SYSTEM GLITCHES",...(r.glitches||[]),"FORECAST",r.oddly_specific_prediction,r.final_verdict,r.evidence_note].filter(Boolean).join("\n\n");
 resultBox.style.display="block";resultBox.scrollIntoView({behavior:"smooth",block:"start"});
}
form.addEventListener("submit",async e=>{
 e.preventDefault();errorBox.style.display="none";resultBox.style.display="none";
 const missing=questions.find(q=>q.req&&!answer(q));if(missing){error("Please answer: "+missing.p);document.querySelector('[data-id="'+missing.id+'"]').scrollIntoView({behavior:"smooth",block:"center"});return;}
 if(!document.querySelector("#consent").checked){error("Please read and accept the data note before submitting.");document.querySelector("#consent").focus();return;}
 const answers=questions.map(q=>({question:q.p,answer:answer(q)}));
 submitBtn.disabled=true;submitBtn.textContent="Consulting the suspicious department…";loadingBox.style.display="block";loadingBox.scrollIntoView({behavior:"smooth",block:"center"});
 try{const response=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({answers})});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"The report could not be generated.");if(!data.report||typeof data.report!=="object")throw new Error("The report came back in an unexpected format.");render(data.report);}
 catch(err){error(err.message||"Something went wrong. Please try again.");}
 finally{loadingBox.style.display="none";submitBtn.disabled=false;submitBtn.textContent="Analyse my questionable existence ↗";}
});
document.querySelector("#copyBtn").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(reportText);const b=document.querySelector("#copyBtn");b.textContent="Copied ✓";setTimeout(()=>b.textContent="Copy report",1800);}catch{error("Clipboard blocked. You can print or save the report as a PDF instead.");}});
document.querySelector("#printBtn").addEventListener("click",()=>window.print());
document.querySelector("#redoBtn").addEventListener("click",()=>{form.reset();progress();resultBox.style.display="none";errorBox.style.display="none";form.scrollIntoView({behavior:"smooth",block:"start"});});
progress();
