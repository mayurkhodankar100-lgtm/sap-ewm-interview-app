let topics=[],completed=JSON.parse(localStorage.getItem('ewmDone')||'[]'),saved=JSON.parse(localStorage.getItem('ewmSaved')||'[]'),plan=JSON.parse(localStorage.getItem('ewmPlan')||'[]'),current=null;
const $=id=>document.getElementById(id);
const dayTopics=[
["EWM foundations","S/4 org structure; Deployment options; Internal process of EWM"],
["Warehouse organisation","S4 org structure; Availability group and stock type; Storage type control parameters"],
["Inbound overview","Simple Inbound process; Vendor master; POSC inbound process"],
["Inbound execution","Different RF scenarios inbound; QRFC Connections; Queue management"],
["Outbound overview","Simple outbound process; Picking and packing scenarios"],
["Outbound process control","POSC OBD; LOSC OBD; WOCR"],
["Warehouse tasks","WOCR; Resource management; Exception Codes"],
["Replenishment","Replenishment; Planned replenishment; Direct replenishment"],
["Advanced replenishment","Order based replenishment; Crate parts replenishment"],
["Cross-docking","Cross docking; 1 PL to 5 PL"],
["Inventory","Physical Inventory process; Physical Inventory process - 2"],
["Value-added processes","Kitting & kit to stock; Kit to order; Reverse kitting"],
["Integration","QM EWM integration; QM EWM integration process flow; TM EWM integration; PP EWM integration process flow"],
["Storage & RF","Pallet storage type; Bulk storage type; RF Framework; PED, Custodian & Owner"],
["Revision & mock interview","Review all marked topics; explain one inbound and one outbound scenario; practise exception handling"]];
const questions=[
["What is SAP EWM?","SAP Extended Warehouse Management supports detailed warehouse execution, including inbound, putaway, internal movements, picking, packing, staging and inventory. Explain how these activities connect in an end-to-end warehouse flow."],
["What is the difference between a warehouse task and a warehouse order?","A warehouse task represents a movement or execution activity. A warehouse order groups warehouse tasks for execution by a resource or worker."],
["What is POSC?","Process-Oriented Storage Control controls a product through defined process steps and intermediate work centres, for example unloading, deconsolidation, quality check and putaway."],
["What is LOSC?","Layout-Oriented Storage Control controls movements through a warehouse layout, such as moving through an intermediate storage area or conveyor-related step."],
["What is replenishment?","Replenishment moves stock from a reserve or source storage area to a picking area so that picking can continue. Be ready to compare planned, direct and order-based replenishment."],
["What is a warehouse order creation rule (WOCR)?","WOCR determines how warehouse tasks are grouped into warehouse orders, using criteria such as activity area, limits and execution considerations."],
["How would you handle a difference during physical inventory?","Describe the controlled count, recording of the difference, recount or investigation where required, approval according to procedure, and posting the adjustment with an audit trail."],
["How does your warehouse experience help in EWM?","Connect real processes—GRN, putaway, replenishment, picking, returns, QC, rework and inventory accuracy—to the corresponding warehouse execution concepts. Be clear about what you have done operationally versus configured in SAP."],
["What is cross-docking?","Cross-docking routes eligible inbound goods toward outbound demand with reduced or no conventional storage, depending on the configured scenario and availability."],
["What are exception codes used for?","They record and manage deviations during warehouse execution, such as quantity differences or task exceptions, and can trigger follow-up actions depending on configuration."]
];
const quizData=[
["Which object groups warehouse tasks for execution?","Warehouse order","Storage bin","Handling unit",0],
["Which control is process-step oriented?","LOSC","POSC","WOCR",1],
["Replenishment primarily supports what?","Keeping pick-face stock available","Creating vendor invoices","Maintaining employee shifts",0],
["Which process checks stock quantity against recorded inventory?","Wave release","Physical inventory","Cross-docking",1],
["WOCR is used to determine what?","Warehouse order creation/grouping","Vendor payment terms","Material valuation",0]
];
function persist(){localStorage.setItem('ewmDone',JSON.stringify(completed));localStorage.setItem('ewmSaved',JSON.stringify(saved));localStorage.setItem('ewmPlan',JSON.stringify(plan));renderStats()}
function renderStats(){$('done').textContent=completed.length;$('total').textContent=topics.length;$('percent').textContent=Math.round(completed.length/Math.max(1,topics.length)*100)+'%'}
function showView(v){['topics','plan','interview','quiz','pdfs'].forEach(x=>$(x+'View').hidden=x!==v);$('detailView').hidden=true;document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.view===v))}
function renderTopics(){let q=$('search').value.toLowerCase();$('topicGrid').innerHTML=topics.filter(t=>t.title.toLowerCase().includes(q)).map(t=>`<article class="topic" data-file="${encodeURIComponent(t.file)}"><h3>${t.title}</h3><small>${completed.includes(t.file)?'✓ Completed':'Open cheat sheet'} ${saved.includes(t.file)?' · ★ Bookmarked':''}</small><div class="bar"><i style="width:${completed.includes(t.file)?'100':'0'}%"></i></div></article>`).join('');document.querySelectorAll('.topic').forEach(el=>el.onclick=()=>openTopic(decodeURIComponent(el.dataset.file)))}
function openTopic(file){current=topics.find(t=>t.file===file);$('topicsView').hidden=true;$('detailView').hidden=false;$('detailTitle').textContent=current.title;$('detailImage').src='assets/'+encodeURIComponent(file);$('markDone').textContent=completed.includes(file)?'✓ Completed (tap to undo)':'Mark as completed';$('bookmark').textContent=saved.includes(file)?'★ Bookmarked':'☆ Bookmark'}
$('back').onclick=()=>{ $('detailView').hidden=true;$('topicsView').hidden=false;renderTopics() };
$('markDone').onclick=()=>{completed=completed.includes(current.file)?completed.filter(x=>x!==current.file):[...completed,current.file];persist();openTopic(current.file)};
$('bookmark').onclick=()=>{saved=saved.includes(current.file)?saved.filter(x=>x!==current.file):[...saved,current.file];persist();openTopic(current.file)};
$('search').oninput=renderTopics;
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>showView(b.dataset.view));
function renderPlan(){$('days').innerHTML=dayTopics.map((d,i)=>`<div class="day"><label><input type="checkbox" data-day="${i}" ${plan.includes(i)?'checked':''}><span><b>Day ${i+1}: ${d[0]}</b><br><small class="muted">${d[1]}</small></span></label></div>`).join('');document.querySelectorAll('[data-day]').forEach(c=>c.onchange=()=>{let n=+c.dataset.day;plan=c.checked?[...new Set([...plan,n])]:plan.filter(x=>x!==n);persist()})}
function renderQA(){$('qas').innerHTML=questions.map((q,i)=>`<div class="qa"><strong>${i+1}. ${q[0]}</strong><button data-qa="${i}">Show answer</button><div class="answer" id="a${i}">${q[1]}</div></div>`).join('');document.querySelectorAll('[data-qa]').forEach(b=>b.onclick=()=>{let a=$('a'+b.dataset.qa);a.classList.toggle('show');b.textContent=a.classList.contains('show')?'Hide answer':'Show answer'})}
function renderQuiz(){$('quiz').innerHTML=quizData.map((q,i)=>`<div class="qa"><strong>${i+1}. ${q[0]}</strong>${q.slice(1,4).map((a,j)=>`<label style="margin:8px 0"><input type="radio" name="q${i}" value="${j}" style="width:auto">${a}</label>`).join('')}<div class="answer" id="result${i}"></div></div>`).join('')+'<button class="primary" id="check">Check score</button>'; $('check').onclick=()=>{let score=0;quizData.forEach((q,i)=>{let v=document.querySelector(`input[name=q${i}]:checked`),r=$('result'+i);r.classList.add('show');if(v&&+v.value===q[4]){score++;r.textContent='Correct';}else r.textContent='Correct answer: '+q[q[4]+1]});$('check').textContent=`Score: ${score}/${quizData.length} · Try again`}}
fetch('topics.json').then(r=>r.json()).then(data=>{topics=data;renderStats();renderTopics();renderPlan();renderQA();renderQuiz()});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));

const newPdfs=[['SAP Introduction – Interview Q&A','SAP_Introduction_QA.pdf','Overview of SAP, ERP, major modules, S/4HANA, HANA, GUI, Fiori, SAP landscape and core modules.'],['SAP Organizational Structures – Interview Q&A','Organizational_Structures_QA.pdf','Client, company, company code, plant, storage location, purchasing and sales organization hierarchy.'],['EWM Putaway Strategies – Interview Q&A','Putaway_Strategies_QA.pdf','Fixed-bin, bulk and pallet putaway, capacity checks, storage type search sequence and troubleshooting.']];
$('pdfList').innerHTML=newPdfs.map(p=>`<article class="topic"><h3>${p[0]}</h3><small>${p[2]}</small><div class="actions"><a href="pdfs/${p[1]}" target="_blank" rel="noopener"><button class="primary">Open PDF</button></a><a href="pdfs/${p[1]}" download><button>Download</button></a></div></article>`).join('');
