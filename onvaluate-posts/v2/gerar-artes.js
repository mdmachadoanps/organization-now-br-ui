const fs=require('fs');const { chromium } = require('playwright');
const logo='data:image/png;base64,'+fs.readFileSync('logo.png').toString('base64');
const C={bg:'#080e14',card:'#141b21',line:'rgba(255,255,255,.12)',or:'#d76145',teal:'#63bccf',tealL:'#a8e0e9',yel:'#f2c14b',slate:'#97a3b6'};
const css=(h)=>`*{box-sizing:border-box;margin:0}body{font-family:Inter,Helvetica,Arial,sans-serif;color:#fff}
.c{width:1080px;height:${h}px;position:relative;overflow:hidden;background:${C.bg};display:flex;flex-direction:column;justify-content:space-between}
.g1{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(99,188,207,.22),transparent 65%);top:-250px;right:-300px}
.g2{position:absolute;width:800px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(215,97,69,.20),transparent 65%);bottom:-300px;left:-300px}
.in{position:relative;display:flex;flex-direction:column;justify-content:space-between;height:100%}
.logo{height:92px}
h1{font-size:92px;line-height:1.06;font-weight:800;letter-spacing:-2px}h1 b{color:${C.teal}}
.sub{font-size:44px;line-height:1.35;color:${C.slate};margin-top:34px}
.card{background:${C.card};border:2px solid ${C.line};border-radius:36px;padding:40px}
.cta{align-self:flex-start;background:${C.or};color:#fff;border-radius:80px;padding:30px 64px;font-size:46px;font-weight:800}
.note{font-size:32px;color:${C.slate};margin-top:22px}
.chip{display:inline-block;border:2px solid ${C.line};border-radius:60px;padding:16px 36px;font-size:40px;font-weight:700;margin:0 14px 16px 0;background:${C.card}}
.lbl{font-size:28px;letter-spacing:3px;color:${C.slate};font-weight:600}
.row{display:flex;justify-content:space-between;font-size:38px;margin-top:22px}.dot{display:inline-block;width:20px;height:20px;border-radius:50%;margin-right:18px}
.bar{display:flex;height:26px;border-radius:14px;overflow:hidden;margin-top:26px}`;
const ring=`<div style="display:flex;align-items:center;gap:50px"><svg width="260" height="260" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="9"/><circle cx="60" cy="60" r="50" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${314*.71} 314" transform="rotate(-90 60 60)"/><text x="60" y="52" text-anchor="middle" font-size="10" fill="${C.slate}" font-family="Inter" letter-spacing="2">NPS</text><text x="60" y="76" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="Inter">+42</text></svg><div><div class="lbl">EXEMPLO · CICLO ATUAL</div><div style="font-size:44px;font-weight:700;margin-top:12px">Experiência do cliente</div></div></div>`;
const dist=`<div class="lbl">DISTRIBUIÇÃO DO NPS · EXEMPLO</div><div class="bar"><div style="width:58%;background:${C.teal}"></div><div style="width:26%;background:${C.slate}"></div><div style="width:16%;background:${C.yel}"></div></div>
<div class="row"><span><i class="dot" style="background:${C.teal}"></i>Promotores</span><b>58%</b></div><div class="row"><span><i class="dot" style="background:${C.slate}"></i>Neutros</span><b>26%</b></div><div class="row"><span><i class="dot" style="background:${C.yel}"></i>Detratores</span><b>16%</b></div>`;
const hs=[40,56,48,70,62,88,92];
const bars=`<div class="lbl">RESPOSTAS POR SEMANA · EXEMPLO</div><div style="display:flex;align-items:flex-end;gap:22px;height:230px;margin-top:26px">${hs.map(v=>`<div style="flex:1;height:${v}%;border-radius:12px 12px 4px 4px;background:linear-gradient(${C.tealL},${C.teal})"></div>`).join('')}</div>`;
const attrs=`<div class="lbl">ATRIBUTOS · EXEMPLO</div>`+[['Atendimento',86],['Estrutura',78],['Comunicação',71]].map(([n,v])=>`<div class="row"><span>${n}</span><b>${v/10}</b></div><div style="height:14px;border-radius:8px;background:rgba(255,255,255,.1);margin-top:10px"><div style="width:${v}%;height:100%;border-radius:8px;background:${C.teal}"></div></div>`).join('');
const chips=['Clientes','Alunos','Pacientes','Equipe'].map(t=>`<span class="chip">${t}</span>`).join('');
const vis={ring,dist,bars,attrs,chips,none:''};
const feed=[
 ['O que é <b>NPS</b>?','Mede a chance de alguém recomendar você, em uma escala de 0 a 10.','ring'],
 ['Como calcular o <b>NPS</b>','% de promotores (9 e 10) menos % de detratores (0 a 6). Neutros: 7 e 8.','dist'],
 ['Decida com <b>dados</b>, não com achismo.','Pergunte, registre e compare ao longo do tempo.','bars'],
 ['<b>Educação:</b> escute seus alunos','Avaliações frequentes mostram o que funciona antes da evasão.','attrs'],
 ['<b>Saúde:</b> a experiência do paciente importa','Do agendamento ao atendimento, avalie cada etapa.','attrs'],
 ['<b>Serviços:</b> peça feedback na hora certa','Quanto mais perto do atendimento, mais fiel é a resposta.','bars'],
 ['Erro comum: <b>perguntar demais</b>','Poucas perguntas bem escolhidas rendem mais respostas.','none'],
 ['Detrator não é o fim.','Uma nota baixa mostra onde melhorar. Corrija e meça de novo.','dist'],
 ['Dashboards e <b>relatórios</b> automáticos','As respostas viram gráficos sem montar nada à mão.','ring'],
 ['Avalie <b>qualquer público</b>','Questionários, NPS e relatórios em uma só plataforma.','chips'],
];
const page=(h,title,sub,v,cta,note,mid)=>`<html><head><style>${css(h)}</style></head><body><div class="c"><div class="g1"></div><div class="g2"></div><div class="in" style="padding:${h>1500?'230px 80px 280px':'80px'}"><img class="logo" src="${logo}" style="align-self:flex-start;width:auto"><div><h1>${title}</h1><div class="sub">${sub}</div>${v?`<div class="card" style="margin-top:50px">${vis[v]}</div>`:''}</div><div><div class="cta">${cta}</div><div class="note">${note}</div></div></div></div></body></html>`;
const st=[
 ['m1','Sua organização <b>mede a satisfação</b> de quem atende?','Responda no direct: sim, às vezes ou ainda não.','none','Responda no direct','onvaluate.com'],
 ['m2','Você sabe qual é o seu <b>NPS</b> hoje?','Responda no direct: sei, não sei ou o que é NPS?','ring','Responda no direct','onvaluate.com'],
 ['m3','Qual público você mais quer <b>ouvir</b>?','Responda no direct com a sua opção.','chips','Responda no direct','onvaluate.com'],
 ['n1','A voz do cliente vira <b>decisão</b>.','Questionários, NPS e dashboards para qualquer organização.','dist','Comece grátis · 30 dias','onvaluate.com'],
 ['n2','Decida com <b>dados</b>, não com achismo.','Relatórios automáticos para melhorar experiência e retenção.','bars','Comece grátis · 30 dias','onvaluate.com'],
 ['n3','Avalie a experiência de <b>qualquer público</b>.','Clientes, alunos, pacientes ou equipe.','chips','Comece grátis · 30 dias','onvaluate.com'],
];
(async()=>{const br=await chromium.launch();
 const shot=async(f,html,h)=>{const p=await br.newPage({viewport:{width:1080,height:h}});await p.setContent(html);await p.waitForTimeout(150);await p.screenshot({path:f,type:'jpeg',quality:93});await p.close();};
 const out=process.argv[2]||'brand';require('fs').mkdirSync(out,{recursive:true});
 for(let i=0;i<10;i++){const[t,s,v]=feed[i];await shot(`${out}/ov-daily${String(i+1).padStart(2,'0')}.jpg`,page(1350,t,s,v,'Comece grátis · 30 dias','onvaluate.com'),1350);}
 for(const[k,t,s,v,c,n] of st){await shot(`${out}/ov-story-${k[0]==='m'?'manha':'noite'}${k[1]}.jpg`,page(1920,t,s,v,c,n),1920);}
 await br.close();})();
