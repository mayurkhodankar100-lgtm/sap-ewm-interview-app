const $=id=>document.getElementById(id);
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

const pdfQuestions = [
// SAP Introduction PDF
['What does SAP stand for?','SAP stands for Systems, Applications, and Products in Data Processing. It is an ERP system used to integrate and manage business processes.','SAP Introduction'],
['What is ERP?','ERP means Enterprise Resource Planning. It integrates business functions such as finance, sales, procurement, HR and logistics.','SAP Introduction'],
['Name the major SAP modules shown in the study sheet.','FI, CO, MM, SD, PP, HCM, EWM, TM and ABAP. Each supports a specific business or technical area.','SAP Introduction'],
['What is SAP S/4HANA?','SAP S/4HANA is SAP’s next-generation ERP suite built on the SAP HANA database. It supports simplified processes, real-time analytics and a modern user experience.','SAP Introduction'],
['What is SAP HANA?','SAP HANA is an in-memory database and data platform developed by SAP. It enables high-speed transaction processing and real-time analytics.','SAP Introduction'],
['What is SAP GUI?','SAP GUI means SAP Graphical User Interface. It allows users to access SAP systems and execute business transactions.','SAP Introduction'],
['What is SAP Fiori?','SAP Fiori is SAP’s modern, role-based user experience. It provides simplified applications accessible through browsers and mobile devices.','SAP Introduction'],
['What is a transaction code (T-code)?','A T-code is a shortcut used to access a specific SAP transaction. The sheet gives MM03 as an example for displaying material master data.','SAP Introduction'],
['What is an SAP system landscape?','A common landscape contains Development (DEV), Quality/Testing (QAS) and Production (PRD). Changes are developed, tested and then moved to production.','SAP Introduction'],
['What is a client in SAP?','A client is a logically independent unit within an SAP system. It contains its own master data, transactional data and configuration.','SAP Introduction'],
['What is SAP Basis?','SAP Basis is the technical administration layer. It handles system installation, users, security, monitoring, transports and performance.','SAP Introduction'],
['What is ABAP?','ABAP means Advanced Business Application Programming. It is SAP’s programming language for reports, interfaces, forms, enhancements and applications.','SAP Introduction'],
['What is SAP FI?','FI means Financial Accounting. It manages financial transactions such as general ledger, accounts payable, accounts receivable and asset accounting.','SAP Introduction'],
['What is SAP CO?','CO means Controlling. It focuses on internal cost and profitability management, including cost centres, internal orders and product costing.','SAP Introduction'],
['What is SAP MM?','MM means Materials Management. It manages procurement, inventory, material master data and vendor-related processes.','SAP Introduction'],
['What is SAP SD?','SD means Sales and Distribution. It manages sales processes such as quotations, sales orders, deliveries, shipping and billing.','SAP Introduction'],
['What is SAP PP?','PP means Production Planning. It manages production planning, material requirements, production orders and manufacturing processes.','SAP Introduction'],
['What is SAP EWM?','EWM means Extended Warehouse Management. It manages advanced warehouse processes such as inbound, outbound, picking, putaway and warehouse monitoring.','SAP Introduction'],
['What is SAP TM?','TM means Transportation Management. It manages transportation planning, freight orders, carrier selection and freight execution.','SAP Introduction'],
['What is master data in SAP?','Master data is relatively stable business information used across transactions, such as material, customer, vendor/business partner and employee data.','SAP Introduction'],
['What is transaction data in SAP?','Transaction data represents business activities performed in SAP, such as purchase orders, sales orders, goods receipts and invoices.','SAP Introduction'],
['What is configuration in SAP?','Configuration means customizing SAP according to business requirements. The sheet notes that functional consultants generally use SPRO and related configuration activities.','SAP Introduction'],
['What is SPRO?','SPRO stands for SAP Project Reference Object and is the main transaction used to access SAP configuration and the Implementation Guide (IMG).','SAP Introduction'],
['What is SAP IMG?','IMG means Implementation Guide. It provides the configuration structure used to customize SAP business processes.','SAP Introduction'],
['What is a transport request?','A transport request is used to move configuration or development changes between SAP systems, commonly from Development to Quality and then Production.','SAP Introduction'],
['What is the difference between a functional and technical consultant?','A functional consultant focuses on business processes and SAP configuration and works with users to understand requirements. A technical consultant focuses on programming, development, integration and system administration.','SAP Introduction'],
// Organizational Structures PDF
['What is organizational structure in SAP?','It represents a company’s business units and their relationships in SAP. The sheet includes client, company, company code, plant, storage location, purchasing and sales structures.','Organizational Structures'],
['What is a client in SAP organizational structure?','The client is the highest organizational level. It is a self-contained business environment with master data, configuration, users and transactional data for multiple company codes.','Organizational Structures'],
['What is a company in SAP?','A company represents a group of legally independent companies or entities and is mainly used for consolidated financial reporting across multiple company codes.','Organizational Structures'],
['What is a company code?','A company code is the smallest organizational unit for which complete financial statements can be created. It represents a legally independent accounting entity and is assigned to a company.','Organizational Structures'],
['What is the difference between a company and a company code?','A company is mainly used for consolidation and can contain multiple company codes. A company code is used for legal accounting and financial reporting.','Organizational Structures'],
['What is a plant in SAP?','A plant is an organizational unit where materials are produced, stored or services are provided. It can represent a factory, warehouse, distribution centre or branch.','Organizational Structures'],
['Can one company code have multiple plants?','Yes. One company code can have multiple plants assigned to it, allowing several locations to operate under the same legal entity.','Organizational Structures'],
['What is a storage location?','A storage location is a physical or logical subdivision of a plant used to manage material stock. It helps maintain inventory quantities separately within the plant.','Organizational Structures'],
['Can one plant have multiple storage locations?','Yes. A plant can contain multiple storage locations, for example for raw materials, finished goods and spare parts.','Organizational Structures'],
['What is a purchasing organization?','It is responsible for procuring materials and services and negotiating with vendors. It manages purchasing activities such as purchase orders, contracts and vendor relationships.','Organizational Structures'],
['Can one purchasing organization be assigned to multiple plants?','Yes. One purchasing organization can be responsible for procurement for multiple plants, supporting centralized purchasing across locations.','Organizational Structures'],
['What is a sales organization?','A sales organization is responsible for selling and distributing products or services to customers. It is the highest organizational unit in SAP SD for sales processing.','Organizational Structures'],
['What is a distribution channel?','A distribution channel defines how products or services are sold to customers. Examples shown are wholesale, retail, direct sales and online sales.','Organizational Structures'],
['What is a division in SAP?','A division is a logical grouping of products or services within a company, such as electronics, software or services.','Organizational Structures'],
['What is a sales area?','A sales area is a combination of Sales Organization, Distribution Channel and Division. It defines the organizational structure in which sales transactions are processed.','Organizational Structures'],
['What is the relationship between company code and plant?','A plant is assigned to a company code. One company code can have multiple plants, but each plant belongs to one company code.','Organizational Structures'],
['What is the relationship between plant and storage location?','A storage location is assigned to a plant and is used to manage inventory separately. One plant can have multiple storage locations.','Organizational Structures'],
['How is a purchasing organization related to company codes?','A purchasing organization can be assigned to one or more company codes depending on the organizational design. It can perform procurement for the assigned company codes and plants.','Organizational Structures'],
['How is a sales organization related to a company code?','A sales organization is assigned to a company code for financial and sales processing. Sales transactions generated by that sales organization are posted to the assigned company code.','Organizational Structures'],
['Explain the common SAP organizational hierarchy shown in the PDF.','A common structure is Client → Company → Company Code → Plant → Storage Location. For sales it is Sales Organization → Distribution Channel → Division → Sales Area; Purchasing Organization manages procurement.','Organizational Structures'],
// Putaway Strategies PDF
['What is a putaway strategy in SAP EWM?','A putaway strategy determines how EWM selects the appropriate storage type and storage bin for incoming stock. It places stock efficiently based on warehouse rules, capacity and product requirements.','Putaway Strategies'],
['What is fixed-bin putaway?','A fixed-bin strategy assigns a specific storage bin to a product or product group. During putaway, EWM searches for the predefined fixed bin.','Putaway Strategies'],
['What are the prerequisites for fixed-bin putaway?','Maintain a fixed storage bin for the product in the relevant warehouse, configure the storage type to use the fixed-bin putaway strategy, and maintain valid warehouse master data such as storage type, storage bin and capacity settings.','Putaway Strategies'],
['How does fixed-bin determination work?','During warehouse task creation, EWM checks the product’s fixed-bin assignment. If the bin is valid and available, EWM proposes it for putaway.','Putaway Strategies'],
['What happens when a fixed bin is full?','Depending on configuration, EWM can search for an alternative bin or create an exception. The behaviour depends on capacity settings and the configured storage-type search sequence.','Putaway Strategies'],
['What is bulk storage putaway?','Bulk storage is used to store large quantities of the same or similar products in bulk locations. EWM considers factors such as capacity, storage type and available bulk storage bins.','Putaway Strategies'],
['When is bulk storage used?','It is commonly used for high-volume products stored in large quantities where individual product bins are not required for every quantity.','Putaway Strategies'],
['How does EWM determine a bulk storage bin?','EWM evaluates the storage type, storage section and bin capacity, then determines a suitable bulk bin based on the configured strategy.','Putaway Strategies'],
['What is pallet storage putaway?','Pallet storage is used when products are stored on pallets in pallet-specific storage locations. EWM considers pallet/handling-unit characteristics and available storage-bin capacity.','Putaway Strategies'],
['What is the difference between fixed-bin and pallet storage?','Fixed-bin storage assigns a predefined bin to a product, often for repetitive storage. Pallet storage focuses on storing handling units or pallets in suitable pallet locations.','Putaway Strategies'],
['What is the role of a handling unit in pallet storage?','A handling unit represents the physical pallet or packaging unit containing stock. EWM uses HU dimensions, weight and storage requirements when determining suitable locations.','Putaway Strategies'],
['How is capacity considered during putaway?','EWM can check weight, volume, HU quantity and other capacity restrictions in the destination bin. If capacity is insufficient, another suitable bin may be determined.','Putaway Strategies'],
['What is storage-type search sequence?','It defines the order in which EWM searches storage types for putaway and helps determine the appropriate storage area before the destination bin is selected.','Putaway Strategies'],
['What is storage-section determination?','It identifies the appropriate section within a storage type for the product. It can be based on product attributes, storage conditions or configured determination rules.','Putaway Strategies'],
['How does product master data influence putaway strategy?','Product master data contains warehouse-relevant information such as storage conditions, dimensions and packaging data. EWM uses it with configuration to determine suitable putaway locations.','Putaway Strategies'],
['What is the difference between putaway strategy and storage-type search sequence?','Putaway strategy defines how the destination bin should be selected within the warehouse process. Storage-type search sequence determines which storage type should be searched first.','Putaway Strategies'],
['How would you troubleshoot fixed-bin putaway failure?','Check the product fixed-bin assignment, storage-type configuration, bin status and capacity. Also verify the storage-type search sequence and warehouse process-type determination.','Putaway Strategies'],
['How would you troubleshoot bulk-storage putaway?','Check bulk storage configuration, available bin capacity, storage section and HU/product requirements. Verify that the correct putaway strategy and storage-type search sequence are determined.','Putaway Strategies'],
['How would you troubleshoot pallet-storage putaway?','Check HU type, pallet dimensions and weight, storage-bin capacity and storage-type configuration. Verify storage-type search, storage-section determination and warehouse task creation.','Putaway Strategies'],
['Compare fixed-bin, bulk and pallet storage strategies.','Fixed-bin storage uses predefined product bins and is suited to repetitive product storage. Bulk storage holds large quantities in bulk locations. Pallet storage places pallets/HUs in pallet-specific bins based on HU characteristics and bin capacity.','Putaway Strategies']
];
questions.push(...pdfQuestions);

const quizData=[
["Which object groups warehouse tasks for execution?","Warehouse order","Storage bin","Handling unit",0],
["Which control is process-step oriented?","LOSC","POSC","WOCR",1],
["Replenishment primarily supports what?","Keeping pick-face stock available","Creating vendor invoices","Maintaining employee shifts",0],
["Which process checks stock quantity against recorded inventory?","Wave release","Physical inventory","Cross-docking",1],
["WOCR is used to determine what?","Warehouse order creation/grouping","Vendor payment terms","Material valuation",0]
];
function showView(v){['interview','quiz'].forEach(x=>{const el=$(x+'View');if(el)el.hidden=x!==v});document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.view===v))}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>showView(b.dataset.view));
const interviewTopics=[
['SAP Introduction & Basics',q=>q[2]==='SAP Introduction'||(!q[2]&&[0,7].includes(questions.indexOf(q)))],
['Organizational Structure',q=>q[2]==='Organizational Structures'],
['Master Data',q=>q[2]==='Master Data'],
['Inbound Process',q=>q[2]==='Inbound Process'],
['Putaway Strategies',q=>q[2]==='Putaway Strategies'],
['Storage Types, Sections & Bins',q=>q[2]==='Storage Types, Sections & Bins'],
['Warehouse Tasks (WT)',q=>q[2]==='Warehouse Tasks'],
['Warehouse Orders & WOCR',q=>q[2]==='Warehouse Orders & WOCR'],
['Outbound Process',q=>q[2]==='Outbound Process'],
['Picking Strategies',q=>q[2]==='Picking Strategies'],
['POSC & LOSC',q=>q[2]==='POSC & LOSC'||(!q[2]&&[2,3].includes(questions.indexOf(q)))],
['Replenishment',q=>q[2]==='Replenishment'||(!q[2]&&questions.indexOf(q)===4)],
['Physical Inventory',q=>q[2]==='Physical Inventory'||(!q[2]&&questions.indexOf(q)===6)],
['RF Framework',q=>q[2]==='RF Framework'],
['Exception Handling',q=>q[2]==='Exception Handling'||(!q[2]&&questions.indexOf(q)===9)],
['Kitting & Deconsolidation',q=>q[2]==='Kitting & Deconsolidation'],
['Cross Docking',q=>q[2]==='Cross Docking'||(!q[2]&&questions.indexOf(q)===8)],
['Resource Management',q=>q[2]==='Resource Management'],
['EWM Integration (MM, SD, PP, QM, TM)',q=>q[2]==='EWM Integration'],
['Real-Time Warehouse Scenarios',q=>q[2]==='Real-Time Warehouse Scenarios'||(!q[2]&&questions.indexOf(q)===7)]
];
function renderQA(){
  const used=new Set();
  let html='';
  interviewTopics.forEach(([title,test])=>{
    const items=questions.map((q,i)=>({q,i})).filter(x=>test(x.q)&&!used.has(x.i));
    items.forEach(x=>used.add(x.i));
    // Hide empty topic headings so the user sees only real question groups.
    if(!items.length) return;
    html+=`<details class="qa-topic"><summary><b>${title}</b><span class="muted">${items.length} questions</span></summary><div class="topic-questions">${items.map(({q,i})=>`<div class="qa"><strong>${i+1}. ${q[0]}</strong>${q[2]?`<small class="muted">Source: ${q[2]}</small>`:''}<div class="actions"><button data-qa="${i}">Show answer</button></div><div class="answer" id="a${i}">${q[1]}</div></div>`).join('')}</div></details>`;
  });
  const other=questions.map((q,i)=>({q,i})).filter(x=>!used.has(x.i));
  if(other.length) html+=`<details class="qa-topic"><summary><b>General &amp; Experience-Based Questions</b><span class="muted">${other.length} questions</span></summary><div class="topic-questions">${other.map(({q,i})=>`<div class="qa"><strong>${i+1}. ${q[0]}</strong><div class="actions"><button data-qa="${i}">Show answer</button></div><div class="answer" id="a${i}">${q[1]}</div></div>`).join('')}</div></details>`;
  $('qas').innerHTML=html || '<p class="muted">No interview questions are available yet.</p>';
  document.querySelectorAll('[data-qa]').forEach(b=>b.onclick=()=>{const a=$('a'+b.dataset.qa);a.classList.toggle('show');b.textContent=a.classList.contains('show')?'Hide answer':'Show answer'});
}
function renderQuiz(){$('quiz').innerHTML=quizData.map((q,i)=>`<div class="qa"><strong>${i+1}. ${q[0]}</strong>${q.slice(1,4).map((a,j)=>`<label style="margin:8px 0"><input type="radio" name="q${i}" value="${j}" style="width:auto">${a}</label>`).join('')}<div class="answer" id="result${i}"></div></div>`).join('')+'<button class="primary" id="check">Check score</button>'; $('check').onclick=()=>{let score=0;quizData.forEach((q,i)=>{let v=document.querySelector(`input[name=q${i}]:checked`),r=$('result'+i);r.classList.add('show');if(v&&+v.value===q[4]){score++;r.textContent='Correct';}else r.textContent='Correct answer: '+q[q[4]+1]});$('check').textContent=`Score: ${score}/${quizData.length} · Try again`}}
renderQA();renderQuiz();showView('interview');
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
