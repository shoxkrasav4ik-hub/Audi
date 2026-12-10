/* Data layer: swap load()/save() for fetch() calls when you add a real backend. */
const KEY='audi_cars_v1', fmt=n=>'$'+Number(n).toLocaleString('en-US');
const CATS={rs:'RS Models',sportback:'Sportback',sedan:'Sedan',suv:'SUV',avant:'Avant',electric:'Electric'};
const STDC=['Mythos Black|#0a0a0a','Glacier White|#f2f2f2','Daytona Gray|#4a4d50','Tango Red|#b3121f','Navarra Blue|#14284b','Nardo Gray|#8d9094','Silver Metallic|#b9bcc0','Matte Black|#1c1c1c'];
const MANC=['Gloss Black|#050505','Matte Black|#1c1c1c','Blood Red|#7a0010','Pearl White|#f4f1ea','Carbon Fiber|#222','Dark Gray|#3a3c3f','Gold|#d4af37'];
// name|year|USD price (indicative)|hp|Nm|drive|engine|0-100|vmax km/h|categories
const ROWS=`Audi RS6 Avant C8|2024|135000|630|850|quattro AWD|4.0 TFSI V8 biturbo|3.6|250|rs avant
Audi RS7 Sportback C8|2024|140000|630|850|quattro AWD|4.0 TFSI V8 biturbo|3.6|250|rs sportback
Audi RS Q8 quattro|2024|140000|600|800|quattro AWD|4.0 TFSI V8 biturbo|3.6|250|rs suv
Audi A8 L|2024|98000|340|500|quattro AWD|3.0 TFSI V6|5.6|250|sedan
Audi R8 V10 Performance|2023|215000|620|580|quattro AWD|5.2 FSI V10|3.1|331|rs
Audi RS5 Coupe|2024|83000|450|600|quattro AWD|2.9 TFSI V6 biturbo|3.9|250|rs
Audi A7 L|2024|78000|340|500|quattro AWD|3.0 TFSI V6|5.3|250|sportback sedan
Audi e-tron GT|2024|107000|476|630|quattro AWD|Dual electric motors|4.1|245|electric sedan
Audi Q8|2024|75000|340|500|quattro AWD|3.0 TFSI V6|5.6|250|suv
Audi Q7|2024|63000|340|500|quattro AWD|3.0 TFSI V6|5.6|250|suv
Audi A6|2024|58000|265|370|quattro AWD|2.0 TFSI|6.1|250|sedan
Audi A5|2024|48000|265|370|quattro AWD|2.0 TFSI|5.7|250|sportback
Audi S8|2024|130000|571|800|quattro AWD|4.0 TFSI V8 biturbo|3.8|250|sedan
Audi RS3|2024|65000|401|500|quattro AWD|2.5 TFSI 5-cyl|3.8|250|rs sedan
Audi RS4 Avant|2024|82000|450|600|quattro AWD|2.9 TFSI V6 biturbo|4.1|250|rs avant
Audi Q5|2024|51000|265|370|quattro AWD|2.0 TFSI|6.1|234|suv
Audi Q3|2024|40000|242|370|quattro AWD|2.0 TFSI|6.9|235|suv
Audi Q4 e-tron|2024|50000|299|460|quattro AWD|Dual electric motors|6.2|180|electric suv
Audi Q6 e-tron|2025|65000|387|620|quattro AWD|Dual electric motors|5.9|210|electric suv
Audi RS e-tron GT|2024|147000|637|830|quattro AWD|Dual electric motors|3.3|250|rs electric sedan
Audi Q8 e-tron|2024|75000|408|664|quattro AWD|Dual electric motors|5.6|200|electric suv`.split('\n').map(r=>r.split('|'));
// mansory concept: label|base index|package|extra hp|extra Nm
const MAN=[['AUDI RS7 C8 MANSORY',1,'Carbon Widebody Stage 2',130,150],['AUDI RS6 C8 MANSORY',0,'Carbon Widebody Stage 2',130,150],['AUDI R8 MANSORY',4,'Aero + Exhaust Stage 1',80,70],['AUDI RS Q8 MANSORY',2,'Forged Carbon Kit',140,160],['AUDI A8 MANSORY',3,'Luxury Interior Package',60,80],['AUDI RS5 MANSORY',5,'Carbon Aero Stage 1',100,120],['AUDI E-TRON GT MANSORY',7,'Carbon Aero + Wheels',60,60],['AUDI Q8 MANSORY',8,'Carbon Body Kit',110,130],['AUDI S8 MANSORY',12,'Executive Stage 1',90,100],['AUDI RS3 MANSORY',13,'Carbon Aero Stage 1',100,110],['AUDI RS6 AVANT MANSORY',0,'Avant Forged Carbon Kit',160,180],['AUDI RS7 SPORTBACK MANSORY',1,'Sportback Forged Carbon Kit',160,180]];
function seed(){const t=Date.now();let L=ROWS.map((r,i)=>({id:'s'+i,brand:'std',name:r[0],gen:r[0].match(/C8/)?'C8':'',year:+r[1],price:+r[2],hp:+r[3],nm:+r[4],drive:r[5],engine:r[6],acc:+r[7],vmax:+r[8],cats:r[9],img:'',desc:`${r[0]} with ${r[6]}, ${r[3]} HP and ${r[4]} Nm. Specs and price are indicative estimates.`,added:t-i}));
 MAN.forEach((m,i)=>{const b=ROWS[m[1]];L.push({id:'m'+i,brand:'mansory',name:m[0],gen:'',year:+b[1],price:Math.round(b[2]*1.5/1000)*1000+25000,hp:+b[3]+m[3],nm:+b[4]+m[4],drive:b[5],engine:b[6]+' (tuned)',acc:+(b[7]-.3).toFixed(1),vmax:+b[8]+(b[8]<300?30:5),cats:b[9]+' mansory',pkg:m[2],concept:true,img:'',desc:`Custom tuning CONCEPT based on the ${b[0]}: ${m[2]}. Not a verified official MANSORY model; all figures and price are estimates.`,added:t-100-i})});return L}
let CARS=load();function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.length)return d}catch(e){}return seed()}
function save(){localStorage.setItem(KEY,JSON.stringify(CARS));renderAll()}
const ph=c=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1c1c"/><stop offset="1" stop-color="${c.brand=='mansory'?'#3a2a05':'#4a0008'}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><g fill="none" stroke="#999" stroke-width="5"><circle cx="250" cy="150" r="30"/><circle cx="290" cy="150" r="30"/><circle cx="330" cy="150" r="30"/><circle cx="370" cy="150" r="30"/></g><text x="320" y="250" fill="#fff" font-size="26" text-anchor="middle" font-family="Arial" font-weight="700">${c.name.replace(/&/g,'and')}</text><text x="320" y="285" fill="#aaa" font-size="14" text-anchor="middle" font-family="Arial">Add a photo URL in Admin → Edit</text></svg>`);
const img=c=>c.img||ph(c);
const card=c=>`<div class="col-md-6 col-xl-4 reveal"><div class="car" data-id="${c.id}"><div class="im"><img loading="lazy" src="${img(c)}" onerror="this.onerror=null;this.src=ph(CARS.find(x=>x.id=='${c.id}'))" alt="${c.name}"></div><div class="bd">
 ${c.concept?'<span class="tag mb-2">CUSTOM CONCEPT · ESTIMATE</span>':''}<h5>${c.name}</h5><div class="muted small">${c.year}${c.pkg?' · '+c.pkg:''}</div><div class="price">${fmt(c.price)} <small class="muted fs-6">est.</small></div>
 <div class="sp"><span>${c.hp} HP</span><span>${c.nm} Nm</span><span>${c.drive}</span><span>0–100: ${c.acc}s</span><span style="grid-column:span 2">${c.engine}</span></div><button class="btn btn-audi">VIEW DETAILS</button></div></div></div>`;
let flt='all';
function renderModels(){let L=CARS.filter(c=>c.brand=='std'&&(flt=='all'||c.cats.split(' ').includes(flt))&&c.name.toLowerCase().includes($('#q').val().toLowerCase()));
 const s=$('#sort').val();if(s=='pa')L.sort((a,b)=>a.price-b.price);if(s=='pd')L.sort((a,b)=>b.price-a.price);if(s=='hp')L.sort((a,b)=>b.hp-a.hp);if(s=='new')L.sort((a,b)=>b.year-a.year||b.added-a.added);
 $('#grid').html(L.map(card).join('')||'<p class="muted">No models found.</p>');}
function renderAll(){renderModels();
 $('#mGrid').html(CARS.filter(c=>c.brand=='mansory').map(card).join('')||'<p>No MANSORY cars.</p>');
 const rs=CARS.filter(c=>c.brand=='std'&&c.cats.includes('rs')&&!/RS4/.test(c.name));
 if($('#rsCar').hasClass('owl-loaded'))$('#rsCar').trigger('destroy.owl.carousel').removeClass('owl-loaded');
 $('#rsCar').html(rs.map(c=>`<div class="px-2"><div class="car" data-id="${c.id}"><div class="im"><img src="${img(c)}" alt="${c.name}"></div><div class="bd"><h5>${c.name}</h5><div class="price">${c.hp} HP</div><button class="btn btn-audi">VIEW DETAILS</button></div></div></div>`).join('')).owlCarousel({loop:rs.length>3,margin:10,nav:false,dots:true,autoplay:true,responsive:{0:{items:1},768:{items:2},1200:{items:3}}});
 const top=[['hp',Math.max(...CARS.filter(c=>c.brand=='std').map(c=>c.hp)),'MAX HP'],['s',2.5,'0–100 KM/H (BEST)'],['kmh',250,'KM/H LIMITED'],['n',CARS.filter(c=>c.brand=='std').length,'MODELS']];
 $('#rsStats').html(top.map(t=>`<div class="col-6 col-md-3 stat"><b data-to="${t[1]}">0</b><span>${t[2]}</span></div>`).join(''));
 const EV={'Audi e-tron GT':['97 kWh','~490 km','up to ~320 kW DC'],'Audi Q4 e-tron':['82 kWh','~520 km','up to ~175 kW DC'],'Audi Q6 e-tron':['100 kWh','~600 km','up to ~270 kW DC'],'Audi Q8 e-tron':['106 kWh','~560 km','up to ~170 kW DC']};
 $('#evGrid').html(Object.keys(EV).map(n=>{const c=CARS.find(x=>x.name==n);return `<div class="col-md-6 col-xl-3 reveal"><div class="ev"><img class="w-100 mb-3" src="${c?img(c):''}"><h5>${n}</h5><ul class="list-unstyled small"><li>Battery: ${EV[n][0]}</li><li>Range: ${EV[n][1]} (WLTP-class est.)</li><li>Charging: ${EV[n][2]}</li><li>Motor power: ${c?c.hp+' HP':'—'}</li><li>quattro: ${c?'Yes (electric quattro)':'—'}</li></ul></div></div>`}).join(''));
 $('#gallery').html(CARS.slice(0,10).map(c=>`<div class="px-1"><img class="w-100 gimg" src="${img(c)}" alt="${c.name}"></div>`).join(''));
 if($('#gallery').hasClass('owl-loaded'))$('#gallery').trigger('destroy.owl.carousel').removeClass('owl-loaded');
 $('#gallery').owlCarousel({loop:true,margin:6,nav:true,navText:['‹','›'],autoplay:true,responsive:{0:{items:1},768:{items:2},1200:{items:3}}});
 $('#cfModel').html('<option>Selected Audi model (optional)</option>'+CARS.map(c=>`<option>${c.name}</option>`).join(''));
 window.observeReveal&&observeReveal();}
function openCar(id){const c=CARS.find(x=>x.id==id),pal=(c.brand=='mansory'?MANC:STDC).map(x=>x.split('|'));
 const kit=c.brand=='mansory'?['Carbon fiber body kit','Custom front bumper','Rear diffuser','Sport exhaust','Custom forged wheels','Interior customization'].map(k=>`<div><small>Concept feature</small>${k}</div>`).join(''):'';
 $('#carBody').html(`<div class="container py-4"><button class="btn btn-outline-light mb-3" data-bs-dismiss="modal">✕ Close</button><div class="row g-4"><div class="col-lg-7"><img id="dtImg" class="dt-img dt-glow" src="${img(c)}" onerror="this.src=ph(CARS.find(x=>x.id=='${c.id}'))">
 <p class="mt-3">Color: <b id="cn">${pal[0][0]}</b></p><div>${pal.map((p,i)=>`<span class="sw ${i?'':'on'}" data-n="${p[0]}" data-c="${p[1]}" style="background:${p[1]}" title="${p[0]}"></span>`).join('')}</div>
 <p class="small text-secondary">Real factory paint photos aren't available for every color, so the photo stays unchanged — the swatch and glow show your selection (no fake recolor).</p></div>
 <div class="col-lg-5">${c.concept?'<span class="tag">CUSTOM CONCEPT · NOT VERIFIED</span>':''}<h2 class="fw-bold">${c.name}</h2><div class="price fs-2">${fmt(c.price)} <small class="muted fs-6">indicative estimate</small></div><p class="text-secondary">${c.desc}</p>
 <div class="kv"><div><small>Engine</small>${c.engine}</div><div><small>Power</small>${c.hp} HP</div><div><small>Torque</small>${c.nm} Nm</div><div><small>Drivetrain</small>${c.drive}</div><div><small>0–100 km/h</small>${c.acc} s</div><div><small>Max speed</small>${c.vmax} km/h</div><div><small>Model year</small>${c.year}</div><div><small>Fuel</small>${c.cats.includes('electric')?'Electric':'Petrol (TFSI)'}</div><div><small>Transmission</small>${c.cats.includes('electric')?'Single-speed':'Automatic (tiptronic / S tronic)'}</div>${kit}</div>
 <button class="btn btn-audi mt-4" data-bs-dismiss="modal" onclick="$('#cfModel').val('${c.name}');location.hash='contact'">ENQUIRE</button></div></div></div>`);
 bootstrap.Modal.getOrCreateInstance('#carModal').show();}
$(document).on('click','.car',function(){openCar($(this).data('id'))});
$(document).on('click','.sw',function(){$('.sw').removeClass('on');$(this).addClass('on');$('#cn').text($(this).data('n'));$('#dtImg').css({opacity:.3}).css('--glow',$(this).data('c')).animate({opacity:1},400)});
$(document).on('click','.gimg',function(){$('#lightbox img').attr('src',this.src);$('#lightbox').addClass('on')});$('#lightbox').click(()=>$('#lightbox').removeClass('on'));
$('#filters').html([['all','All Models'],...Object.entries(CATS)].map(f=>`<button class="chip ${f[0]=='all'?'on':''}" data-f="${f[0]}">${f[1]}</button>`).join(''));
$(document).on('click','.chip',function(){flt=$(this).data('f');$('.chip').removeClass('on');$(this).addClass('on');renderModels();observeReveal()});
$('#q,#sort').on('input change',renderModels);
$('#searchBtn').click(()=>{location.hash='models';setTimeout(()=>$('#q').focus(),500)});
$('#cf').submit(function(e){e.preventDefault();localStorage.setItem('audi_msgs',(localStorage.getItem('audi_msgs')||'')+'1');$('#cfOk').text('Thanks! (saved locally — demo)');this.reset()});
const TR={EN:['Vorsprung durch Technik','Born to Perform. Built to Dominate.'],UZ:['Vorsprung durch Technik','Mukammallik uchun tug‘ilgan. Hukmronlik uchun yaratilgan.'],RU:['Vorsprung durch Technik','Рождён для скорости. Создан побеждать.']};
$('#lang').change(function(){const t=TR[this.value];$('#heroTitle').text(t[0]);$('#heroSub').text(t[1]);document.documentElement.lang=this.value.toLowerCase()});
const HIST=[['1899','August Horch founded his first automotive company.'],['1909','Audi was established.'],['1910','The first Audi automobile.'],['1932','Auto Union was formed and the four-ring identity was introduced.'],['1980','Audi quattro revolutionized rally and all-wheel-drive technology.'],['1994','Audi A8 introduced an innovative aluminium body.'],['2006','Audi R8 debuted.'],['2011','Audi RS models continued expanding.'],['2018','Audi e-tron entered the electric era.'],['2020s','Audi accelerated its electric and performance development.']];
$('#tl').html(HIST.map((h,i)=>`<div class="tl-i reveal ${i==0?'on':''}"><h4>${h[0]}</h4><p>${h[1]}</p></div>`).join(''));$(document).on('click','.tl-i',function(){$('.tl-i').removeClass('on');$(this).addClass('on')});
const FAQ=[['Who founded Audi?','August Horch, who had earlier founded Horch, started Audi in Zwickau in 1909 after leaving his first company.'],['Why is it called Audi?','"Audi" is the Latin translation of "Horch" (German for "listen"), proposed by a student after the name Horch could not be reused.'],['What do the four rings represent?','The four companies — Audi, DKW, Horch and Wanderer — that merged into Auto Union in 1932.'],['How did quattro become famous?','Introduced in 1980, permanent all-wheel drive plus turbo power dominated rallying in the early 1980s and carried over to road cars.'],['How did Audi become premium?','Through technology leadership — quattro, aluminium Space Frame (A8), TDI/TFSI engines, Le Mans wins and later e-tron electric cars.']];
$('#faq').html(FAQ.map((f,i)=>`<div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button ${i?'collapsed':''}" data-bs-toggle="collapse" data-bs-target="#f${i}">${f[0]}</button></h2><div id="f${i}" class="accordion-collapse collapse ${i?'':'show'}" data-bs-parent="#faq"><div class="accordion-body text-secondary">${f[1]}</div></div></div>`).join(''));
const TECH=[['bi-diagram-3','quattro AWD','Permanent all-wheel drive that shifts torque to the axle with most grip.'],['bi-fuel-pump','TFSI Engine','Turbocharged direct-injection petrol engines.'],['bi-droplet','TDI Engine','Turbocharged direct-injection diesel engines.'],['bi-gear-wide-connected','S tronic','Dual-clutch transmission for quick, smooth shifts.'],['bi-speedometer2','Virtual Cockpit','Fully digital, configurable driver display.'],['bi-lightbulb','Matrix LED','Adaptive headlights that mask other drivers.'],['bi-sliders','Audi Drive Select','Switch between driving modes.'],['bi-lightning-charge','Electric quattro','Two motors controlling AWD electrically.']];
$('#techGrid').html(TECH.map(t=>`<div class="col-md-6 col-xl-3 reveal"><div class="tc"><i class="bi ${t[0]}"></i><h5 class="mt-3">${t[1]}</h5><p class="text-secondary mb-0">${t[2]}</p></div></div>`).join(''));
$(function(){renderAll();$('#heroCar').html('<img id="hc" alt="Audi RS6">');const r=CARS[0];$('#hc').attr('src',img(r)).on('load',()=>$('#heroCar').addClass('in'));setTimeout(()=>$('#heroCar').addClass('in'),800)});

/* ---------- ADMIN (DEMO AUTH — NOT SECURE) ---------- */
const DEMO_HASH=h('audi2026'); function h(s){let x=5381;for(const c of s)x=(x*33^c.charCodeAt(0))>>>0;return x}
let sess=false,view='over',editId=null;
$('#adminBtn').click(()=>{$('#admin').addClass('on');sess?showDash():($('#login').removeClass('d-none'),$('#dash').addClass('d-none'))});
$('#closeAd').click(()=>$('#admin').removeClass('on'));
$('#eye').click(()=>{const p=$('#p');p.attr('type',p.attr('type')=='password'?'text':'password')});
$('#doLogin').click(()=>{if($('#u').val()=='admin'&&h($('#p').val())==DEMO_HASH){sess=true;$('#err').text('');showDash()}else $('#err').text('Incorrect username or password!')});
$('#p,#u').on('keydown',function(e){if(e.key==='Enter'){$('#doLogin').click()}});
function showDash(){$('#login').addClass('d-none');$('#dash').removeClass('d-none');nav()}
const MENU=[['over','Overview'],['all','All Cars'],['add','Add New Car'],['edit','Edit Cars'],['del','Delete Cars'],['price','Manage Prices'],['std','Standard Audi Models'],['man','MANSORY Models'],['out','Logout']];
function nav(){$('#side').html('<div class="px-4 mb-3 fw-bold">AUDI ADMIN <small class="text-warning d-block">demo</small></div>'+MENU.map(m=>`<a data-v="${m[0]}" class="${m[0]==view?'on':''}">${m[1]}</a>`).join(''));adView()}
$(document).on('click','#side a',function(){const v=$(this).data('v');if(v=='out'){sess=false;$('#admin').removeClass('on');return}view=v;editId=null;nav()});
const total=L=>L.reduce((s,c)=>s+c.price,0);
function adView(){const m=$('#adMain');
 if(view=='over'){const S=CARS.filter(c=>c.brand=='std'),M=CARS.filter(c=>c.brand=='mansory'),rec=[...CARS].sort((a,b)=>b.added-a.added).slice(0,5);
  m.html(`<h3>Overview</h3><div class="row g-3 mb-4">${[['Total cars',CARS.length],['Standard Audi',S.length],['MANSORY',M.length],['Catalog value',fmt(total(CARS))]].map(x=>`<div class="col-6 col-lg-3"><div class="card-d"><small class="text-secondary">${x[0]}</small><b>${x[1]}</b></div></div>`).join('')}</div>
  <div class="row g-3"><div class="col-lg-6"><div class="card-d"><h6>Catalog value by brand (USD)</h6><div id="mo" style="height:240px"></div></div></div><div class="col-lg-6"><div class="card-d"><h6>Recently added</h6>${rec.map(c=>`<div class="py-1 border-bottom border-dark">${c.name} <span class="float-end text-secondary">${fmt(c.price)}</span></div>`).join('')}</div></div></div>`);
  setTimeout(()=>Morris.Bar({element:'mo',data:[{y:'Standard',a:total(S)},{y:'MANSORY',a:total(M)}],xkey:'y',ykeys:['a'],labels:['Value'],barColors:['#E30613'],gridTextColor:'#aaa',hideHover:'auto'}),50)}
 else if(view=='add'||(view=='edit'&&editId))form();
 else if(view=='price')prices();
 else table(view=='std'?'std':view=='man'?'mansory':'');}
function table(br,q=''){const mode=view,L=CARS.filter(c=>(!br||c.brand==br)&&c.name.toLowerCase().includes(q.toLowerCase()));
 $('#adMain').html(`<h3>${MENU.find(x=>x[0]==view)[1]}</h3><input id="aq" class="form-control dark mb-3" placeholder="Search cars..." value="${q}"><div class="table-responsive-md"><table class="table"><thead><tr><th>Name</th><th>Type</th><th>Price</th><th>HP</th><th></th></tr></thead><tbody>${L.map(c=>`<tr><td>${c.name}</td><td>${c.brand=='std'?'Standard':'MANSORY'}</td><td>${fmt(c.price)}</td><td>${c.hp}</td><td class="text-nowrap">${mode!='del'?`<button class="btn btn-sm btn-outline-light" data-e="${c.id}">Edit</button> `:''}${mode!='edit'?`<button class="btn btn-sm btn-audi" data-d="${c.id}">Delete</button>`:''}</td></tr>`).join('')}</tbody></table></div>`);
 $('#aq').on('input',function(){table(br,this.value);$('#aq').focus().val(q=this.value)}).focus().val(q)}
$(document).on('click','[data-e]',function(){editId=$(this).data('e');view='edit';nav()});
$(document).on('click','[data-d]',function(){const id=$(this).data('d'),c=CARS.find(x=>x.id==id);
 $('#cm').remove();$('body').append(`<div class="modal fade" id="cm"><div class="modal-dialog modal-dialog-centered" style="z-index:5000"><div class="modal-content bg-dark text-white p-4"><h5>Are you sure you want to delete this car?</h5><p class="text-secondary">${c.name}</p><div class="text-end"><button class="btn btn-outline-light" data-bs-dismiss="modal">Cancel</button> <button id="yes" class="btn btn-audi">Confirm</button></div></div></div></div>`);
 const mo=new bootstrap.Modal('#cm');mo.show();$('#yes').click(()=>{CARS=CARS.filter(x=>x.id!=id);save();mo.hide();adView()})});
function form(){const c=editId?CARS.find(x=>x.id==editId):{brand:'std',cats:'sedan',drive:'quattro AWD',year:2025},F=(k,l,t='text')=>`<div class="col-md-4"><label class="small text-secondary">${l}</label><input class="form-control dark" name="${k}" type="${t}" value="${(c[k]??'').toString().replace(/"/g,'&quot;')}"></div>`;
 $('#adMain').html(`<h3>${editId?'Edit Car':'Add New Car'}</h3><form id="cf2" class="row g-3">${F('name','Car name')}${F('model','Model')}${F('gen','Model generation')}${F('year','Model year','number')}${F('price','Price (USD)','number')}${F('hp','Horsepower','number')}${F('nm','Torque (Nm)','number')}${F('engine','Engine')}${F('drive','Drivetrain')}${F('acc','0–100 km/h (s)','number')}${F('vmax','Max speed (km/h)','number')}
 <div class="col-md-4"><label class="small text-secondary">Brand</label><input class="form-control dark" value="Audi" readonly></div>
 <div class="col-md-4"><label class="small text-secondary">Standard or MANSORY</label><select name="brand" class="form-select dark"><option value="std" ${c.brand=='std'?'selected':''}>Standard Audi</option><option value="mansory" ${c.brand=='mansory'?'selected':''}>MANSORY</option></select></div>
 <div class="col-md-4"><label class="small text-secondary">Category</label><select name="cat" class="form-select dark">${Object.entries(CATS).map(e=>`<option value="${e[0]}" ${c.cats.split(' ')[0]==e[0]?'selected':''}>${e[1]}</option>`).join('')}</select></div>
 <div class="col-12"><label class="small text-secondary">Image URL</label><input class="form-control dark" name="img" value="${c.img||''}"></div><div class="col-12"><label class="small text-secondary">Description</label><textarea class="form-control dark" name="desc" rows="3">${c.desc||''}</textarea></div>
 <div class="col-12"><button class="btn btn-audi">Save Car</button> <button type="button" id="cancel" class="btn btn-outline-light">Cancel</button></div></form>`);
 $('#cancel').click(()=>{editId=null;view='all';nav()});
 $('#cf2').submit(function(e){e.preventDefault();const d=Object.fromEntries(new FormData(this));['year','price','hp','nm','acc','vmax'].forEach(k=>d[k]=+d[k]||0);
  const cats=[d.cat].concat(d.brand=='mansory'?['mansory']:[]).join(' ');delete d.cat;
  if(editId){Object.assign(CARS.find(x=>x.id==editId),d,{cats,concept:d.brand=='mansory'})}else CARS.push({...d,cats,id:'u'+Date.now(),added:Date.now(),concept:d.brand=='mansory',pkg:d.brand=='mansory'?'Custom':''});
  save();editId=null;view='all';nav()})}
function prices(){$('#adMain').html(`<h3>Manage Prices</h3><div class="card-d mb-3 row g-2 align-items-end"><div class="col-md-3"><label class="small">Apply to</label><select id="pb" class="form-select dark"><option value="">All cars</option><option value="std">Standard</option><option value="mansory">MANSORY</option></select></div><div class="col-md-3"><label class="small">Percent</label><input id="pp" type="number" class="form-control dark" value="5"></div><div class="col-md-6"><button class="btn btn-audi" id="pi">Increase</button> <button class="btn btn-outline-light" id="pd">Decrease</button></div></div>
 <div class="table-responsive-md"><table class="table"><tbody>${CARS.map(c=>`<tr><td>${c.name}</td><td style="width:170px"><input class="form-control form-control-sm dark pr" data-id="${c.id}" type="number" value="${c.price}"></td><td><button class="btn btn-sm btn-audi sp1" data-id="${c.id}">Set price</button></td></tr>`).join('')}</tbody></table></div>`);
 const bulk=s=>{const b=$('#pb').val(),p=+$('#pp').val();CARS.forEach(c=>{if(!b||c.brand==b)c.price=Math.round(c.price*(1+s*p/100))});save();prices()};$('#pi').click(()=>bulk(1));$('#pd').click(()=>bulk(-1))}
$(document).on('click','.sp1',function(){const id=$(this).data('id');CARS.find(c=>c.id==id).price=+$(`.pr[data-id=${id}]`).val()||0;save();$(this).text('Saved ✓')});
