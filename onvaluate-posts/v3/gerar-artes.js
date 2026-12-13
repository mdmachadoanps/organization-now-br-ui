// Gerador das artes Onvaluate v3 — uso: node gerar-artes.js [pasta-de-saida]
// Precisa de logo-onvaluate-transp.png na mesma pasta.
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'logo-onvaluate-transp.png')).toString('base64');
const C = { bg:'#080e14', card:'#141b21', line:'rgba(255,255,255,.10)', or:'#d76145', teal:'#63bccf', tealL:'#a8e0e9', yel:'#f2c14b', slate:'#97a3b6' };
const scoreColor = n => n <= 6 ? C.yel : n <= 8 ? C.slate : C.teal;

const css = (h) => `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,Helvetica,Arial,sans-serif;color:#fff;-webkit-font-smoothing:antialiased}
.c{width:1080px;height:${h}px;position:relative;overflow:hidden;background:${C.bg}}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:54px 54px;-webkit-mask-image:radial-gradient(ellipse at 80% 0%,#000 10%,transparent 60%)}
.glow{position:absolute;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,rgba(99,188,207,.16),transparent 62%);top:-520px;right:-420px}
.glow2{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(215,97,69,.12),transparent 62%);bottom:-520px;left:-380px}
.in{position:absolute;inset:0;display:flex;flex-direction:column}
.head{display:flex;justify-content:space-between;align-items:center}
.logo{height:80px}
.tag{font-size:24px;font-weight:700;letter-spacing:3px;color:${C.slate};border:2px solid ${C.line};border-radius:40px;padding:12px 26px}
.tag i{font-style:normal;color:${C.tealL}}
.main{flex:1;display:flex;flex-direction:column;justify-content:center}
.k{font-size:26px;font-weight:800;letter-spacing:4px;color:${C.teal};margin-bottom:26px}
h1{font-size:84px;line-height:1.04;font-weight:800;letter-spacing:-2.5px}
h1 b{color:${C.teal};font-weight:800}
h1 em{font-style:normal;color:${C.or}}
.p{font-size:36px;line-height:1.4;color:${C.slate};margin-top:28px}
.p strong{color:#fff;font-weight:700}
.card{background:${C.card};border:2px solid ${C.line};border-radius:32px;padding:40px}
.ex{font-size:22px;letter-spacing:2px;color:${C.slate};font-weight:600;margin-top:22px;opacity:.8}
.foot{display:flex;justify-content:space-between;align-items:center;padding-top:30px}
.scale{display:flex;gap:6px;margin-bottom:28px}.scale span{flex:1;height:10px;border-radius:5px}
.cta{background:${C.or};border-radius:60px;padding:18px 36px;font-size:30px;font-weight:800}
.url{font-size:30px;font-weight:600;color:${C.slate}}
.lbl{font-size:22px;font-weight:800;letter-spacing:3px;color:${C.slate}}
.btn{flex:1;height:84px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800;background:rgba(255,255,255,.06);border:2px solid ${C.line}}
.step{display:flex;gap:30px;align-items:flex-start}
.num{flex:none;width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;color:${C.bg}}
.st{font-size:38px;font-weight:800;line-height:1.2}.sd{font-size:30px;color:${C.slate};margin-top:6px;line-height:1.35}
.opt{border:3px solid ${C.line};background:${C.card};border-radius:28px;padding:34px 40px;font-size:44px;font-weight:700;display:flex;align-items:center;gap:26px}
.opt .dot{width:30px;height:30px;border-radius:50%;border:4px solid ${C.slate}}`;

const scaleStrip = `<div class="scale">${[...Array(11)].map((_, n) => `<span style="background:${scoreColor(n)};opacity:${n<=6?.85:1}"></span>`).join('')}</div>`;

// ---------- componentes visuais ----------
const surveyCard = `<div class="card" style="margin-top:56px">
 <div class="lbl">PESQUISA · EXEMPLO</div>
 <div style="font-size:38px;font-weight:700;line-height:1.3;margin:22px 0 30px">De 0 a 10, quanto você recomendaria a nossa empresa a um amigo?</div>
 <div style="display:flex;gap:8px">${[...Array(11)].map((_, n) => n === 9
   ? `<div class="btn" style="background:${C.teal};border-color:${C.teal};color:${C.bg};transform:scale(1.12)">${n}</div>`
   : `<div class="btn" style="color:${scoreColor(n)}">${n}</div>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;font-size:22px;color:${C.slate};margin-top:14px"><span>Nada provável</span><span>Muito provável</span></div>
 <div style="margin-top:30px;border:2px solid ${C.line};border-radius:18px;padding:24px 28px;font-size:30px;color:${C.slate}">E por quê? <span style="color:#fff">O atendimento foi rápido e…</span><span style="display:inline-block;width:3px;height:32px;background:${C.teal};vertical-align:middle;margin-left:4px"></span></div>
</div>`;

const dotGrid = (() => { let s = ''; for (let i = 0; i < 100; i++) { const c = i < 60 ? C.teal : i < 85 ? C.slate : C.yel; s += `<span style="width:30px;height:30px;border-radius:50%;background:${c}"></span>`; }
  return `<div style="display:grid;grid-template-columns:repeat(10,30px);gap:12px">${s}</div>`; })();
const npsCalc = `<div class="card" style="margin-top:50px;display:flex;gap:50px;align-items:center">
 ${dotGrid}
 <div style="flex:1">
  <div style="font-size:30px;line-height:1.9"><span style="color:${C.teal}">●</span> 60 promotores <span style="color:${C.slate}">(9–10)</span><br><span style="color:${C.slate}">●</span> 25 neutros <span style="color:${C.slate}">(7–8)</span><br><span style="color:${C.yel}">●</span> 15 detratores <span style="color:${C.slate}">(0–6)</span></div>
  <div style="height:2px;background:${C.line};margin:26px 0"></div>
  <div style="font-size:44px;font-weight:800;color:${C.slate}">60 − 15</div>
  <div style="font-size:96px;font-weight:800;line-height:1;margin-top:8px">NPS <span style="color:${C.teal}">45</span></div>
 </div></div><div class="ex">100 RESPOSTAS · EXEMPLO ILUSTRATIVO</div>`;

const spark = (pts, col) => { const w = 360, h = 110, max = Math.max(...pts), min = Math.min(...pts);
  const xy = pts.map((v, i) => [i * w / (pts.length - 1), h - (v - min) / (max - min) * h]);
  return `<svg width="${w}" height="${h + 16}" viewBox="-8 -8 ${w + 16} ${h + 16}"><polyline points="${xy.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${xy.at(-1)[0]}" cy="${xy.at(-1)[1]}" r="11" fill="${col}"/></svg>`; };
const vsCards = `<div style="display:flex;gap:28px;margin-top:56px">
 <div class="card" style="flex:1;opacity:.75"><div class="lbl">ACHISMO</div><div style="font-size:40px;font-weight:700;line-height:1.3;margin-top:24px;color:${C.slate}">“Parece que o atendimento melhorou.”</div><div style="font-size:28px;color:${C.slate};margin-top:28px">Melhorou quanto? Para quem? Desde quando?</div></div>
 <div class="card" style="flex:1.15;border-color:${C.teal}"><div class="lbl" style="color:${C.teal}">DADO</div><div style="font-size:30px;color:${C.slate};margin-top:24px">NPS do atendimento</div><div style="font-size:72px;font-weight:800;margin:6px 0 18px">32 → <span style="color:${C.teal}">47</span></div>${spark([32, 30, 36, 39, 38, 44, 47], C.teal)}<div style="font-size:24px;color:${C.slate};margin-top:8px">últimos 3 meses</div></div>
</div><div class="ex">EXEMPLO ILUSTRATIVO</div>`;

const timeline = (items) => `<div style="margin-top:56px;position:relative">
 <div style="position:absolute;left:37px;top:40px;bottom:40px;width:3px;background:${C.line}"></div>
 ${items.map(([t, d, c], i) => `<div class="step" style="margin-top:${i ? 40 : 0}px;position:relative"><div class="num" style="background:${c}">${i + 1}</div><div style="padding-top:6px"><div class="st">${t}</div><div class="sd">${d}</div></div></div>`).join('')}
</div>`;

const journey = `<div class="card" style="margin-top:56px">
 ${[['Agendamento', 8.9], ['Recepção', 6.4], ['Consulta', 9.4], ['Retorno', 8.1]].map(([n, v], i) => { const col = v < 7 ? C.yel : v < 9 ? C.slate : C.teal;
   return `<div style="display:flex;align-items:center;gap:26px;${i ? 'margin-top:30px' : ''}"><div style="width:250px;font-size:34px;font-weight:700">${n}</div><div style="flex:1;height:22px;border-radius:11px;background:rgba(255,255,255,.07)"><div style="width:${v * 10}%;height:100%;border-radius:11px;background:${col}"></div></div><div style="width:90px;text-align:right;font-size:40px;font-weight:800;color:${col}">${v.toFixed(1).replace('.', ',')}</div></div>${v < 7 ? `<div style="margin:12px 0 0 276px;font-size:26px;color:${C.yel};font-weight:700">↑ aqui está o gargalo</div>` : ''}`; }).join('')}
</div><div class="ex">NOTA MÉDIA POR ETAPA · EXEMPLO ILUSTRATIVO</div>`;

const decay = `<div class="card" style="margin-top:56px">
 <div style="display:flex;align-items:flex-end;gap:24px;height:300px">
 ${[['Logo após', 100, C.teal], ['No mesmo dia', 84, C.teal], ['1 semana', 50, C.slate], ['1 mês', 24, C.yel]].map(([l, v, c]) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%"><div style="width:100%;height:${v}%;border-radius:18px 18px 6px 6px;background:${c};opacity:${.55 + v / 250}"></div></div>`).join('')}
 </div>
 <div style="display:flex;gap:24px;margin-top:18px">${['Logo após', 'No mesmo dia', '1 semana', '1 mês'].map(l => `<div style="flex:1;text-align:center;font-size:28px;font-weight:700">${l}</div>`).join('')}</div>
 <div style="font-size:26px;color:${C.slate};margin-top:26px;text-align:center">quanto o cliente ainda lembra do atendimento</div>
</div>`;

const doDont = `<div style="display:flex;gap:28px;margin-top:56px">
 <div class="card" style="flex:1"><div class="lbl" style="color:${C.yel}">✕ EVITE</div>${['25 perguntas obrigatórias', 'Perguntas que ninguém vai usar', 'Pedir semanas depois'].map(t => `<div style="font-size:34px;line-height:1.3;margin-top:28px;color:${C.slate}">${t}</div>`).join('')}</div>
 <div class="card" style="flex:1;border-color:${C.teal}"><div class="lbl" style="color:${C.teal}">✓ PREFIRA</div>${['1 nota de 0 a 10', '1 pergunta aberta: por quê?', 'Até 3 perguntas sobre o que você vai mudar'].map(t => `<div style="font-size:34px;line-height:1.3;margin-top:28px;font-weight:700">${t}</div>`).join('')}</div>
</div>`;

const steps4 = timeline([
  ['Responda rápido', 'Agradeça e mostre que a nota foi lida.', C.yel],
  ['Entenda o motivo', 'O “por quê” vale mais que a nota.', C.slate],
  ['Corrija a causa', 'Não só o caso: o que gerou o problema.', C.teal],
  ['Meça de novo', 'Conte o que mudou e acompanhe a nota.', C.or]]);

const dash = (() => { const hs = [42, 55, 48, 66, 61, 80, 92];
  return `<div class="card" style="margin-top:56px;padding:34px">
 <div style="display:flex;justify-content:space-between;align-items:center"><div class="lbl">VISÃO GERAL · EXEMPLO</div><div style="display:flex;gap:10px">${[C.or, C.yel, C.teal].map(c => `<span style="width:14px;height:14px;border-radius:50%;background:${c}"></span>`).join('')}</div></div>
 <div style="display:flex;gap:18px;margin-top:26px">${[['NPS', '45', C.teal], ['Respostas', '312', '#fff'], ['Promotores', '60%', C.tealL]].map(([l, v, c]) => `<div style="flex:1;background:rgba(255,255,255,.05);border-radius:20px;padding:24px 26px"><div style="font-size:24px;color:${C.slate}">${l}</div><div style="font-size:58px;font-weight:800;color:${c};margin-top:4px">${v}</div></div>`).join('')}</div>
 <div style="display:flex;align-items:flex-end;gap:16px;height:210px;margin-top:30px">${hs.map((v, i) => `<div style="flex:1;height:${v}%;border-radius:12px 12px 4px 4px;background:${i === hs.length - 1 ? C.teal : 'rgba(99,188,207,.35)'}"></div>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;font-size:22px;color:${C.slate};margin-top:12px"><span>respostas por semana</span><span>atualizado automaticamente</span></div>
</div>`; })();

const audiences = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:56px">
 ${[['Clientes', 'Você nos indicaria a um amigo?', C.teal], ['Alunos', 'Como foi este módulo?', C.yel], ['Pacientes', 'Como foi seu atendimento hoje?', C.tealL], ['Equipe', 'Você indicaria trabalhar aqui?', C.or]].map(([a, q, c]) => `<div class="card" style="padding:34px"><div style="width:56px;height:8px;border-radius:4px;background:${c}"></div><div style="font-size:42px;font-weight:800;margin-top:24px">${a}</div><div style="font-size:30px;color:${C.slate};margin-top:12px;line-height:1.35">“${q}”</div></div>`).join('')}
</div>`;

// ---------- posts do feed (1080x1350) ----------
const feed = [
  ['O BÁSICO DO NPS', 'Uma pergunta diz mais que um <b>questionário inteiro.</b>', '', surveyCard],
  ['COMO CALCULAR', 'De onde sai o seu <b>NPS</b>?', '% de promotores menos % de detratores dá uma pontuação de −100 a +100, sem %. Neutros contam só no total.', npsCalc],
  ['DADOS × ACHISMO', '“Acho que estão gostando” <b>não é métrica.</b>', '', vsCards],
  ['EDUCAÇÃO', 'Quando ouvir seus <b>alunos?</b>', 'Não espere o fim do ano: ouvir no caminho dá tempo de agir.', timeline([
    ['Nas primeiras semanas', 'Como está a adaptação?', C.teal], ['No meio do período', 'Aulas e professores: o que ajustar?', C.slate], ['No fim do ciclo', 'NPS geral: indicariam a escola?', C.or]])],
  ['SAÚDE', 'A experiência do paciente <b>tem etapas.</b>', 'Uma nota por etapa mostra exatamente onde agir.', journey],
  ['SERVIÇOS', 'Feedback tem <b>prazo de validade.</b>', 'Peça logo após o atendimento, enquanto a experiência ainda está fresca.', decay],
  ['ERRO COMUM', 'Seu questionário é <b>longo demais?</b>', 'Quem desiste na pergunta 12 não responde nenhuma.', doDont],
  ['DETRATORES', 'Recebeu uma nota 3. <b>E agora?</b>', '', steps4],
  ['DASHBOARDS', 'Respostas viram <b>relatório.</b> Sem planilha.', '', dash],
  ['PARA QUEM É', 'Avalie <b>qualquer público</b> que você atende.', '', audiences],
];

// ---------- stories (1080x1920) ----------
const opts = (list) => `<div style="display:flex;flex-direction:column;gap:22px;margin-top:70px">${list.map(t => `<div class="opt"><span class="dot"></span>${t}</div>`).join('')}</div>`;
const bigCta = `<div style="margin-top:70px"><div class="cta" style="display:inline-block;font-size:48px;padding:32px 60px">Comece grátis · 30 dias</div><div style="font-size:40px;font-weight:700;margin-top:28px">onvaluate.com</div></div>`;
const stories = [
  ['manha1', 'ENQUETE', 'Você mede a satisfação de <b>quem você atende?</b>', opts(['Sim, sempre', 'Às vezes', 'Ainda não']), 'Responda no direct'],
  ['manha2', 'ENQUETE', 'Você sabe qual é o seu <b>NPS</b> hoje?', opts(['Sei de cor', 'Não sei', 'O que é NPS?']), 'Responda no direct'],
  ['manha3', 'ENQUETE', 'Qual público você mais quer <b>ouvir?</b>', opts(['Clientes', 'Alunos', 'Pacientes', 'Equipe']), 'Responda no direct'],
  ['noite1', 'ONVALUATE', 'A voz de quem você atende vira <b>decisão.</b>', `<div class="p" style="font-size:44px">Questionários digitais, NPS, dashboards e relatórios em uma só plataforma.</div>${bigCta}`, ''],
  ['noite2', 'ONVALUATE', 'Decida com <b>dados</b>, não com achismo.', `<div style="transform:scale(1);margin-top:10px">${dash}</div>${bigCta}`, ''],
  ['noite3', 'ONVALUATE', 'Avalie <b>qualquer público</b> que você atende.', audiences + bigCta, ''],
];

const feedPage = (i, [k, t, p, vis]) => `<html><head><style>${css(1350)}</style></head><body><div class="c"><div class="grid"></div><div class="glow"></div><div class="glow2"></div>
<div class="in" style="padding:70px 80px 64px">
 <div class="head"><img class="logo" src="${logo}"><div class="tag">GUIA <i>${String(i + 1).padStart(2, '0')}/10</i></div></div>
 <div class="main"><div class="k">${k}</div><h1>${t}</h1>${p ? `<div class="p">${p}</div>` : ''}${vis}</div>
 <div>${scaleStrip}<div class="foot" style="padding-top:0"><div class="cta">Comece grátis · 30 dias</div><div class="url">onvaluate.com</div></div></div>
</div></div></body></html>`;

const storyPage = ([, k, t, vis, hint]) => `<html><head><style>${css(1920)}
h1{font-size:100px}</style></head><body><div class="c"><div class="grid"></div><div class="glow"></div><div class="glow2"></div>
<div class="in" style="padding:220px 80px 250px">
 <div class="head"><img class="logo" src="${logo}" style="height:104px"></div>
 <div class="main"><div class="k" style="font-size:30px">${k}</div><h1>${t}</h1>${vis}${hint ? `<div style="font-size:40px;font-weight:700;color:${C.tealL};margin-top:60px">${hint}</div>` : ''}</div>
 <div>${scaleStrip}${hint ? '<div class="url">onvaluate.com</div>' : ''}</div>
</div></div></body></html>`;

(async () => {
  const out = process.argv[2] || path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const br = await chromium.launch();
  const shot = async (f, html, h) => { const p = await br.newPage({ viewport: { width: 1080, height: h } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    const over = await p.evaluate(() => { const m = document.querySelector('.main'); return m.scrollHeight - m.clientHeight; }); if (over > 2) console.warn('TRANSBORDA', f, over);
    await p.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 92 }); await p.close(); };
  for (let i = 0; i < feed.length; i++) await shot(`ov-daily${String(i + 1).padStart(2, '0')}.jpg`, feedPage(i, feed[i]), 1350);
  for (const s of stories) await shot(`ov-story-${s[0]}.jpg`, storyPage(s), 1920);
  await br.close();
})();
