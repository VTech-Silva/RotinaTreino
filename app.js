const equipment=[
 ['Supino máquina','img/chest-press.webp','Peito','Supino com halteres ou flexão inclinada'],
 ['Puxada alta','img/lat-pulldown.jpg','Costas','Remada baixa ou puxada com pegada neutra'],
 ['Remada baixa','img/seated-row.jpg','Costas','Remada unilateral com halter'],
 ['Leg press','img/leg-press.jpg','Pernas','Agachamento goblet com halter'],
 ['Cadeira extensora','img/leg-extension.jpg','Quadríceps','Agachamento com peso corporal'],
 ['Desenvolvimento com halteres','img/shoulder-press.jpg','Ombros','Desenvolvimento na máquina']
];
const workouts=[
 ['Treino A — segunda: peito, ombro e tríceps',[
  ['Supino máquina','3 × 10–12','Supino com halteres ou flexão inclinada'],
  ['Crucifixo máquina','2 × 12','Crucifixo com halteres leve'],
  ['Desenvolvimento com halteres','3 × 10','Desenvolvimento na máquina'],
  ['Elevação lateral','2 × 12','Elevação lateral no cabo'],
  ['Tríceps na polia com corda','3 × 12','Tríceps testa com halter']]],
 ['Treino B — terça: costas e bíceps',[
  ['Puxada alta','3 × 10–12','Puxada com pegada neutra'],
  ['Remada baixa','3 × 10–12','Remada unilateral com halter'],
  ['Remada máquina','2 × 12','Remada curvada com halteres leve'],
  ['Rosca direta com halteres','3 × 10–12','Rosca na polia'],
  ['Rosca martelo','2 × 12','Rosca alternada']]],
 ['Treino C — quinta: pernas e panturrilha',[
  ['Leg press','3 × 10–12','Agachamento goblet com halter'],
  ['Cadeira extensora','3 × 12','Agachamento com peso corporal'],
  ['Mesa ou cadeira flexora','3 × 12','Stiff com halteres leve'],
  ['Elevação pélvica','2 × 12','Ponte de glúteo no solo'],
  ['Panturrilha','3 × 15','Panturrilha no leg press']]],
 ['Treino D — sexta: corpo todo leve e abdômen',[
  ['Supino máquina leve','2 × 12','Flexão inclinada'],
  ['Puxada alta leve','2 × 12','Remada baixa leve'],
  ['Leg press leve','2 × 12','Agachamento goblet leve'],
  ['Elevação lateral leve','2 × 12','Desenvolvimento leve'],
  ['Prancha','3 × 20–40s','Abdominal no solo'],
  ['Abdominal','2 × 15','Elevação de joelhos deitado']]]
];
const KEY='rotinaTreinoLogs';
const load=()=>JSON.parse(localStorage.getItem(KEY)||'[]');
const save=logs=>localStorage.setItem(KEY,JSON.stringify(logs));
const today=()=>new Date().toISOString().slice(0,10);
document.querySelector('#equipment').innerHTML=equipment.map(e=>`<article class="card"><img src="${e[1]}" alt="${e[0]}"><h3>${e[0]}</h3><p><b>Grupo:</b> ${e[2]}<br><b>Se estiver ocupado:</b> ${e[3]}</p></article>`).join('');
document.querySelector('#workouts').innerHTML=workouts.map((w,wi)=>`<article class="workout"><h3>${w[0]}</h3><table><tr><th>Exercício</th><th>Séries</th><th>Alternativa</th><th>Registrar</th></tr>${w[1].map((e,ei)=>`<tr><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td><td><input type="date" id="date-${wi}-${ei}" value="${today()}"><br><input type="number" step="0.5" min="0" placeholder="Carga kg" id="load-${wi}-${ei}"><br><input type="number" min="0" placeholder="Repetições" id="reps-${wi}-${ei}"><br><button type="button" onclick="addLog(${wi},${ei})">Salvar</button><div class="small" id="last-${wi}-${ei}"></div></td></tr>`).join('')}</table></article>`).join('');
function render(){
 const logs=load();
 workouts.forEach((w,wi)=>w[1].forEach((e,ei)=>{
  const mine=logs.filter(l=>l.exercise===e[0]);
  const el=document.querySelector(`#last-${wi}-${ei}`);
  el.textContent=mine.length?`Último: ${mine[mine.length-1].date} — ${mine[mine.length-1].load} kg × ${mine[mine.length-1].reps}`:'Sem registro ainda.';
 }));
 document.querySelector('#history').innerHTML=logs.length?`<table><tr><th>Data</th><th>Exercício</th><th>Carga</th><th>Repetições</th><th></th></tr>${logs.slice().reverse().map((l,i)=>`<tr><td>${l.date}</td><td>${l.exercise}</td><td>${l.load} kg</td><td>${l.reps}</td><td><button type="button" onclick="removeLog(${logs.length-1-i})">Excluir</button></td></tr>`).join('')}</table>`:'<p>Nenhum registro ainda.</p>';
}
function addLog(wi,ei){
 const exercise=workouts[wi][1][ei][0];
 const date=document.querySelector(`#date-${wi}-${ei}`).value;
 const loadValue=document.querySelector(`#load-${wi}-${ei}`).value;
 const reps=document.querySelector(`#reps-${wi}-${ei}`).value;
 if(!date||loadValue===''||reps===''){alert('Preencha data, carga e repetições.');return;}
 const logs=load();logs.push({date,exercise,load:Number(loadValue),reps:Number(reps)});save(logs);render();
}
function removeLog(index){const logs=load();logs.splice(index,1);save(logs);render();}
document.querySelector('#exportBtn').onclick=()=>{
 const blob=new Blob([JSON.stringify(load(),null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='historico-treino.json';a.click();URL.revokeObjectURL(a.href);
};
document.querySelector('#importInput').onchange=async event=>{
 const file=event.target.files[0];if(!file)return;
 try{const data=JSON.parse(await file.text());if(!Array.isArray(data))throw new Error();save(data);render();alert('Backup importado.');}
 catch{alert('Arquivo inválido.');}
};
document.querySelector('#clearBtn').onclick=()=>{if(confirm('Apagar todo o histórico deste navegador?')){save([]);render();}};
render();
