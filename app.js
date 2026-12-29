const CONCURSOS=[
 {id:'bacen-tecnico',nome:'Bacen Técnico',banca:'FGV',prova:'2027-04-11',vagas:'50 + CR',salario:'R$ 9.492',info:'Específicos + redação = 80% da nota',areas:['Português','Raciocínio Lógico','Direito Constitucional','Direito Administrativo']},
 {id:'bacen-auditor',nome:'Bacen Auditor',banca:'FGV',prova:'2027-04-11',vagas:'100 + CR',salario:'R$ 21.192',info:'Superior qualquer área · 4 perfis',areas:['Português','Raciocínio Lógico','LGPD/Dados','Conhecimentos Bancários']},
 {id:'receita-auditor',nome:'Receita Auditor-Fiscal',banca:'FGV',prova:'2027-03-21',vagas:'30',salario:'R$ 24.114',info:'Específicos peso 2 decidem',areas:['Português','Raciocínio Lógico','Direito Constitucional','Direito Administrativo']},
 {id:'receita-analista',nome:'Receita Analista-Tributário',banca:'FGV',prova:'2027-03-21',vagas:'116',salario:'R$ 13.928',info:'Superior qualquer área',areas:['Português','Raciocínio Lógico','Direito Administrativo','LGPD/Dados']},
 {id:'anpd',nome:'ANPD Especialista',banca:'Cebraspe',prova:'2027-04-18',vagas:'50 + CR',salario:'R$ 18.918',info:'Certo/errado: erro anula acerto',areas:['LGPD/Dados','Direito Constitucional','Direito Administrativo','Português']},
 {id:'bnb-analista',nome:'BNB Analista Bancário',banca:'FGV',prova:'2027-06-30',vagas:'60 + 180 CR',salario:'R$ 4.382 + benef.',info:'Pré-edital · nível médio',areas:['Conhecimentos Bancários','Português','Raciocínio Lógico','LGPD/Dados']},
 {id:'bnb-ti',nome:'BNB Especialista TI',banca:'FGV',prova:'2027-06-30',vagas:'110 + 330 CR',salario:'a partir de R$ 7.584',info:'Pré-edital · maior cargo',areas:['LGPD/Dados','Raciocínio Lógico','Português','Direito Administrativo']},
 {id:'bnb-advogado',nome:'BNB Advogado',banca:'FGV',prova:'2027-06-30',vagas:'10 + 30 CR',salario:'a confirmar no edital',info:'Pré-edital · Direito bancário',areas:['Direito Constitucional','Direito Administrativo','Conhecimentos Bancários','Português']},
];
const PLANOS=[
 {nome:'Mapa em PDF',preco:'R$ 47,90',per:'pagamento único',itens:['Mapas visuais do seu concurso','Plano até a prova + checklist 1-7-30','Flashcards e resumão de véspera']},
 {nome:'PACK COMPLETO',preco:'R$ 97',per:'pagamento único',destaque:true,itens:['Mapa em PDF do concurso','Material completo (aulas + questões comentadas)','Acesso ao site Trilha da Posse por 6 meses','Rotina personalizada + revisão automática','Atualização se sair retificação']},
 {nome:'Site Trilha da Posse',preco:'R$ 19,90/mês',per:'assinatura, cancele quando quiser',itens:['Questões que ensinam + lições interativas','Simulado cronometrado e treino de erros','Mapa de calor e raio-X das bancas','Progresso, XP e revisão espaçada']},
];
let S=JSON.parse(localStorage.getItem('trilha-posse')||'{"xp":0,"respostas":{},"erros":[],"ultimoDia":"","streak":0,"concurso":"bacen-tecnico"}');
function salvar(){localStorage.setItem('trilha-posse',JSON.stringify(S))}
function hoje(){return new Date().toISOString().slice(0,10)}
function ganharXP(n){S.xp+=n;const h=hoje();if(S.ultimoDia!==h){const ontem=new Date(Date.now()-864e5).toISOString().slice(0,10);S.streak=(S.ultimoDia===ontem)?S.streak+1:1;S.ultimoDia=h}salvar();hud()}
function hud(){document.getElementById('hud-xp').textContent='⭐ '+S.xp+' XP';document.getElementById('hud-nivel').textContent='Nível '+(1+Math.floor(S.xp/200));document.getElementById('hud-streak').textContent='🔥 '+S.streak+' dias'}
function ir(v){document.querySelectorAll('.view').forEach(e=>e.classList.remove('ativo'));document.getElementById('view-'+v).classList.add('ativo');document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('ativo',b.dataset.view===v));window.scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>ir(b.dataset.view));
function diasAte(d){return Math.max(0,Math.ceil((new Date(d)-new Date(hoje()))/864e5))}
function renderConcursos(){
 document.getElementById('concursos').innerHTML=CONCURSOS.map(c=>`<div class="card ${S.concurso===c.id?'sel':''}">
  <span class="tag">${c.banca}</span> <span class="tag">⏳ ${diasAte(c.prova)} dias</span>
  <h3>${c.nome}</h3><p>${c.vagas} vagas · ${c.salario}<br>${c.info}</p>
  <button class="cta2" onclick="escolher('${c.id}')">É esse 🎯</button></div>`).join('');
 const opts=CONCURSOS.map(c=>`<option value="${c.id}">${c.nome}</option>`).join('');
 document.getElementById('r-concurso').innerHTML=opts;document.getElementById('m-concurso').innerHTML=opts;
 document.getElementById('r-concurso').value=S.concurso;document.getElementById('m-concurso').value=S.concurso;
 const c=CONCURSOS.find(x=>x.id===S.concurso);document.getElementById('r-data').value=c.prova;
 renderMapa();renderProgresso();
}
function escolher(id){S.concurso=id;salvar();renderConcursos()}
function renderProgresso(){
 const areas=[...new Set(QUESTOES.map(q=>q.area))];
 document.getElementById('progresso').innerHTML=areas.map(a=>{
  const qs=QUESTOES.filter(q=>q.area===a);const resp=qs.filter((q,i)=>S.respostas[QUESTOES.indexOf(q)]!==undefined);
  const acertos=qs.filter(q=>S.respostas[QUESTOES.indexOf(q)]===true).length;
  const pct=resp.length?Math.round(100*acertos/resp.length):0;
  return `<div class="prog"><b>${a}</b><div class="barra"><i style="width:${pct}%"></i></div><span>${acertos}/${resp.length} · ${pct}%</span></div>`}).join('');
 const n=S.erros.length;
 document.getElementById('revisao-box').innerHTML=n?`<div class="card" style="margin-top:16px"><h3>🔁 Revisão de hoje: ${n} questão(ões) que você errou</h3><p>Revisar em 1, 7 e 30 dias fixa o conteúdo. Comece pelos erros.</p><button class="cta" onclick="ir('treino');treinoErros()">Revisar agora</button></div>`:'';
}
/* QUIZ */
let fila=[],pos=0,acertosSessao=0,timer=null,segundos=0;
function embaralhar(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])}
function iniciarQuiz(lista,titulo,tempoSeg){
 fila=lista;pos=0;acertosSessao=0;clearInterval(timer);
 if(!fila.length){document.getElementById('quiz').innerHTML='<div class="card">Nenhuma questão aqui ainda. Faça um treino rápido primeiro 🎯</div>';return}
 if(tempoSeg){segundos=tempoSeg;timer=setInterval(()=>{segundos--;const el=document.getElementById('cron');if(el)el.textContent='⏱ '+Math.floor(segundos/60)+':'+String(segundos%60).padStart(2,'0');if(segundos<=0){clearInterval(timer);fimQuiz()}},1000)}
 mostrarQuestao(titulo);
}
function treinoRapido(){
 const area=document.getElementById('f-area').value,banca=document.getElementById('f-banca').value;
 let idx=QUESTOES.map((q,i)=>i).filter(i=>(!area||QUESTOES[i].area===area)&&(!banca||QUESTOES[i].banca===banca||QUESTOES[i].banca==='Ambas'));
 iniciarQuiz(embaralhar(idx).slice(0,5),'Treino rápido');
}
function simulado(){iniciarQuiz(embaralhar(QUESTOES.map((q,i)=>i)).slice(0,20),'Simulado',20*180)}
function treinoErros(){iniciarQuiz(embaralhar([...S.erros]).slice(0,10),'Revisão dos erros')}
function mostrarQuestao(titulo){
 const i=fila[pos],q=QUESTOES[i];
 document.getElementById('quiz').innerHTML=`<div class="card">
  <span class="tag">${titulo} · ${pos+1}/${fila.length}</span> <span class="tag">${q.area}</span> <span class="tag">${q.banca}</span> <span class="tag" id="cron"></span>
  <h3>${q.pergunta}</h3>
  ${q.opcoes.map((o,j)=>`<button class="opcao" onclick="responder(${j})">${'ABCDE'[j]}) ${o}</button>`).join('')}
  <div id="fb"></div></div>`;
}
function responder(j){
 const i=fila[pos],q=QUESTOES[i],certa=j===q.correta;
 document.querySelectorAll('.opcao').forEach((b,k)=>{b.disabled=true;if(k===q.correta)b.classList.add('certa');else if(k===j)b.classList.add('errada')});
 S.respostas[i]=certa;
 if(certa){acertosSessao++;S.erros=S.erros.filter(x=>x!==i);ganharXP(10)}else if(!S.erros.includes(i)){S.erros.push(i);ganharXP(2)}
 salvar();renderProgresso();
 document.getElementById('fb').innerHTML=`<div class="feedback ${certa?'ok':'no'}">
  <h3>${certa?'Boaaa! 🎉 +10 XP':'Quase! A certa é a letra '+'ABCDE'[q.correta]}</h3>
  <p><b>O que essa questão cobra:</b> ${q.explicacao}</p>
  ${q.pegadinha?`<p><b>⚠️ Pegadinha:</b> ${q.pegadinha}</p>`:''}
  <button class="cta" onclick="proxima()">${pos+1<fila.length?'Próxima →':'Ver resultado'}</button></div>`;
}
function proxima(){pos++;if(pos<fila.length)mostrarQuestao('Treino');else fimQuiz()}
function fimQuiz(){clearInterval(timer);const pct=fila.length?Math.round(100*acertosSessao/fila.length):0;
 document.getElementById('quiz').innerHTML=`<div class="card" style="text-align:center"><h2>${pct>=70?'🏆 Mandou bem!':pct>=50?'💪 Bom caminho!':'🌱 Todo aprovado já errou assim'}</h2>
 <p class="preco">${acertosSessao}/${fila.length} · ${pct}%</p>
 <p>${S.erros.length?'Você tem '+S.erros.length+' erro(s) na fila de revisão 1-7-30.':'Nenhum erro pendente. 🎯'}</p>
 <button class="cta" onclick="treinoRapido()">Treinar mais 5</button> <button class="cta2" onclick="treinoErros()">Revisar erros</button></div>`}
/* LIÇÕES */
function renderLicoes(){
 document.getElementById('licoes').innerHTML=LICOES.map((l,i)=>`<div class="card"><span class="tag">${l.area}</span><h3>${l.titulo}</h3><button class="cta2" onclick="abrirLicao(${i})">Jogar ▶</button></div>`).join('');
}
function abrirLicao(i){const l=LICOES[i];
 document.getElementById('licao-box').innerHTML=`<div class="card" style="margin-top:16px;max-width:760px"><span class="tag">${l.area}</span><h3>${l.titulo}</h3>
 <p style="font-size:18px">${l.texto.replace('___','<input id="lic-resp" style="width:170px" placeholder="complete aqui">')}</p>
 <button class="cta" onclick="corrigirLicao(${i})">Conferir</button><div id="lic-fb"></div></div>`;
 document.getElementById('licao-box').scrollIntoView({behavior:'smooth'});
}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function corrigirLicao(i){const l=LICOES[i],v=norm(document.getElementById('lic-resp').value);
 const ok=[l.resposta,...(l.aceitas||[])].some(a=>norm(a)===v);
 if(ok)ganharXP(15);
 document.getElementById('lic-fb').innerHTML=`<div class="feedback ${ok?'ok':'no'}"><h3>${ok?'Boaaa! 🎉 +15 XP':'A resposta é: '+l.resposta}</h3><p>${l.explicacao}</p></div>`;
}
/* ROTINA */
function gerarRotina(){
 const id=document.getElementById('r-concurso').value,c=CONCURSOS.find(x=>x.id===id);
 const horas=+document.getElementById('r-horas').value,dias=+document.getElementById('r-dias').value;
 const data=document.getElementById('r-data').value||c.prova;
 const faltam=diasAte(data),semanas=Math.max(1,Math.round(faltam/7));
 const temas=(MAPAS[id]||[]).slice().sort((a,b)=>b.peso-a.peso);
 const totalPeso=temas.reduce((s,t)=>s+t.peso,0),horasSemana=horas*dias;
 const linhas=temas.map(t=>{const h=horasSemana*t.peso/totalPeso;return `<tr><td><b>${t.tema}</b><br><small>${t.dica}</small></td><td class="peso">${'●'.repeat(t.peso)}${'○'.repeat(5-t.peso)}</td><td>${h.toFixed(1).replace('.',',')} h/sem</td><td>${Math.round(h*60/ (horas*60) *10)/10} sessões</td></tr>`}).join('');
 document.getElementById('rotina-box').innerHTML=`<div class="card"><h3>🎯 ${c.nome} (${c.banca}) — faltam ${faltam} dias (${semanas} semanas)</h3>
 <p><b>${horas}h/dia × ${dias} dias = ${horasSemana}h/semana · ${horasSemana*semanas}h até a prova.</b> Divisão pelo peso de cada tema no edital:</p>
 <table><tr><th>Tema</th><th>Peso</th><th>Tempo</th><th>Ritmo</th></tr>${linhas}</table>
 <h4>Como montar cada dia (${horas}h)</h4>
 <ol><li><b>50% teoria ativa</b> — mapa/material do tema do dia, anotando com suas palavras.</li>
 <li><b>35% questões</b> — treino aqui no site, lendo a explicação de cada erro.</li>
 <li><b>15% revisão 1-7-30</b> — erros de ontem, da semana passada e do mês passado.</li></ol>
 <h4>Fases até a prova</h4>
 <ul><li><b>Até ${Math.round(semanas*0.6)}ª semana:</b> fechar o edital pelos temas de maior peso.</li>
 <li><b>Depois:</b> 1 simulado cronometrado por semana + redação/discursiva semanal (se o cargo tiver).</li>
 <li><b>Última semana:</b> só resumão, flashcards e revisão dos erros. Nada de conteúdo novo.</li></ul></div>`;
}
/* MAPAS / BANCAS / PACK */
function renderMapa(){
 const id=document.getElementById('m-concurso').value||S.concurso;
 const temas=(MAPAS[id]||[]).slice().sort((a,b)=>b.peso-a.peso);
 document.getElementById('mapa-box').innerHTML=`<table><tr><th>Tema</th><th>Peso na prova</th><th>Como atacar</th></tr>
 ${temas.map(t=>`<tr><td><b>${t.tema}</b></td><td class="peso" style="color:${t.peso>=4?'#dc2626':t.peso===3?'#d97706':'#22c55e'}">${'●'.repeat(t.peso)}${'○'.repeat(5-t.peso)}</td><td>${t.dica}</td></tr>`).join('')}</table>`;
}
function renderBancas(){
 document.getElementById('bancas-box').innerHTML=Object.entries(BANCAS).map(([nome,b])=>`<div class="card">
  <span class="tag">${nome}</span><h3>${b.nome||nome}</h3><p>${b.perfil}</p>
  <h4>Armadilhas clássicas</h4><ul>${b.armadilhas.map(a=>`<li>${a}</li>`).join('')}</ul>
  <h4>Estratégia</h4><ul>${(Array.isArray(b.estrategia)?b.estrategia:[b.estrategia]).map(a=>`<li>${a}</li>`).join('')}</ul></div>`).join('');
}
function renderPlanos(){
 document.getElementById('planos').innerHTML=PLANOS.map(p=>`<div class="card ${p.destaque?'plano-destaque':''}">
  ${p.destaque?'<span class="selo">MAIS COMPLETO</span>':''}<h3>${p.nome}</h3>
  <div class="preco">${p.preco}</div><p class="sub">${p.per}</p>
  <ul>${p.itens.map(i=>`<li>${i}</li>`).join('')}</ul>
  <button class="cta" onclick="alert('Checkout Kiwify em breve — link na bio do @showdevendasthe')">Quero esse</button></div>`).join('');
}
document.getElementById('m-concurso').onchange=renderMapa;
const areasSel=[...new Set(QUESTOES.map(q=>q.area))];
document.getElementById('f-area').innerHTML='<option value="">Todas</option>'+areasSel.map(a=>`<option>${a}</option>`).join('');
renderConcursos();renderLicoes();renderBancas();renderPlanos();hud();
