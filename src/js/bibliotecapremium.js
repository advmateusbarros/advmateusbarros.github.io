/* SBA Biblioteca Premium — progressive enhancement, no API credentials.
 * HTML is the crawlable source; indice.json v1 supplements cards that are missing.
 * The CMS still writes its original regions, sections, and CollectionPage on publish.
 */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const main = $('#acervo');
  if (!main || !document.body.classList.contains('sba-biblioteca-page')) return;
  const HOST = 'https://souzabarrosaraujo.adv.br';
  const labels = {direitomedico:'Direito Médico', trabalhista:'Direito do Trabalho', tributario:'Direito Tributário', criminal:'Direito Criminal', licitacoes:'Licitações e Contratos Administrativos', empresarial:'Direito Empresarial', previdenciario:'Direito Previdenciário'};
  const ids = {direitomedico:'direito-medico', trabalhista:'direito-do-trabalho', tributario:'direito-tributario', criminal:'direito-criminal', licitacoes:'licitacoes', empresarial:'direito-empresarial', previdenciario:'direito-previdenciario'};
  const knownIds = Object.fromEntries(Object.entries(ids).map(([a,id])=>[id,a]));
  const state = {q:'',area:'',type:'',sort:'recent',saved:false};
  const records = new Map(), sections = new Map(), areaNames = new Map();
  const iconMark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
  const normalize = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const text = el => el ? el.textContent.replace(/\s+/g,' ').trim() : '';
  const make = (tag, cls, value) => { const e = document.createElement(tag); if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e; };
  const dateOK = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d));
  const prettyDate = d => dateOK(d) ? d.split('-').reverse().join('/') : '';
  const local = u => { try {const x=new URL(u,HOST);return x.protocol==='https:' && x.origin===HOST && !x.username && !x.password ? x : null;}catch{return null;} };
  // Avoid false duplicates for .html / extensionless paths, but keep distinct paths and case.
  const keyOf = u => {const x=local(u);return x ? x.pathname.replace(/\/index\.html$/i,'/').replace(/\.html$/i,'').replace(/\/+$/,'') : '';};
  const contentURL = (u,guide=false) => {const x=local(u); return x && !x.search && !x.hash && (guide ? /^\/[^/]+\/[^/]+\/(?:index\.html)?$/i.test(x.pathname) && !/^\/(?:publicacoes|ferramentas|src|assets)\//i.test(x.pathname) : /^\/(?:publicacoes|ferramentas)\/[^/]+\/.+/i.test(x.pathname) && !/\/$/.test(x.pathname)) ? x.href : '';};
  const imgURL = u => {const x=local(u);return x && /^\/(?:publicacoes\/imagens|src\/images)\//.test(x.pathname) ? x.href : '';};
  const pathArea = (u,guide=false) => {const x=local(u);return x?.pathname.match(guide ? /^\/([^/]+)\// : /^\/(?:publicacoes|ferramentas)\/([^/]+)\//)?.[1] || '';};
  const guessKind = (u, label, c) => c?.dataset.bpKind==='guia'?'guia':(/^\/ferramentas\//.test(local(u)?.pathname || '') || /^ferramenta\b/i.test(label))?'ferramenta':'artigo';
  let saved = new Set();
  try {const v=JSON.parse(localStorage.getItem('sba-biblioteca-salvos-v1') || '[]');if(Array.isArray(v))saved=new Set(v.filter(x=>typeof x==='string'));}catch{}
  function store(){try{localStorage.setItem('sba-biblioteca-salvos-v1',JSON.stringify([...saved]));}catch{}}
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = (()=>{
    let enter, leave;
    const observed=new Set();
    if('IntersectionObserver' in window){
      enter=new IntersectionObserver(entries=>{if(mq.matches)return;for(const e of entries)if(e.isIntersecting && !e.target.hidden)e.target.classList.add('bp-in-view');},{threshold:.03,rootMargin:'0px 0px -8px 0px'});
      leave=new IntersectionObserver(entries=>{for(const e of entries)if(!e.isIntersecting)e.target.classList.remove('bp-in-view');},{threshold:0,rootMargin:'55px 0px 55px 0px'});
    }
    function add(el){if(!el||observed.has(el)||!enter)return;observed.add(el);enter.observe(el);leave.observe(el);}
    function reset(el){el.classList.remove('bp-in-view');if(enter&&observed.has(el)){enter.unobserve(el);leave.unobserve(el);enter.observe(el);leave.observe(el);}}
    function mode(){document.body.classList.toggle('bp-motion-on',!!enter&&!mq.matches);if(mq.matches)observed.forEach(e=>e.classList.remove('bp-in-view'));else observed.forEach(reset);}
    mode();mq.addEventListener?.('change',mode);
    return {add,reset};
  })();
  const explorer=$('#bp-explorer'), query=$('#bp-search'), areaSel=$('#bp-area'), typeSel=$('#bp-type'), sortSel=$('#bp-sort'), savedBtn=$('#bp-saved');
  const result=$('#bp-result'), empty=$('#bp-empty'), resetBtn=$('#bp-reset');
  function registerSection(sec, area){
    const grid=Array.from(sec.children).find(x=>x.matches('div.grid'));if(!grid)return null;
    if(sections.has(sec))return sections.get(sec);
    const head=Array.from(sec.children).find(x=>x!==grid&&x.querySelector('h2'));
    const name=text($('h2',sec))||'Outros conteúdos';
    const s={el:sec,grid,head,name,area,items:[],limit:6};sections.set(sec,s);
    if(area && !areaNames.has(area))areaNames.set(area,labels[area]||name);
    if(head){head.classList.add('bp-section-head');s.count=make('span','bp-section-count');head.append(s.count);motion.add(head);}
    const more=make('div','bp-more');const b=make('button','', 'Ver mais conteúdos');b.type='button';more.append(b);more.hidden=true;sec.append(more);s.more=more;s.moreButton=b;
    b.addEventListener('click',()=>{const prev=s.items.filter(r=>!r.el.hidden).length;s.limit+=6;render(false);const next=s.items.filter(match).sort(order)[prev];if(next){next.link.focus({preventScroll:true});next.el.scrollIntoView({block:'nearest',behavior:mq.matches?'instant':'smooth'});}});
    return s;
  }
  function ensureSection(area){
    const existing=[...sections.values()].find(s=>s.area===area&&!s.el.hasAttribute('data-bp-guides'));
    if(existing)return existing;
    const id=ids[area]||('acervo-'+(area.replace(/[^a-z0-9-]/gi,'-')||'outros'));
    const sec=make('section');sec.id=document.getElementById(id)?id+'-publicacoes':id;sec.setAttribute('aria-labelledby','h2-'+sec.id);
    const head=make('div');const h=make('h2','',labels[area]||areaNames.get(area)||area.replace(/[-_]/g,' ')||'Outros conteúdos');h.id='h2-'+sec.id;head.append(h);sec.append(head,make('div','grid md:grid-cols-2 gap-6'));main.insertBefore(sec,$('#guias-juridicos')||$('#atuacao'));
    return registerSection(sec,area);
  }
  let ordinal=0;
  function decorate(r){
    const a=r.link,c=r.el;
    if(!r.meta){r.meta=make('div','bp-card-meta');const h=$('h3',a);a.insertBefore(r.meta,h||null);}
    r.meta.replaceChildren(make('span','',r.kind==='guia'?'Guia temático':r.kind==='ferramenta'?'Ferramenta interativa':'Artigo jurídico'));
    if(r.date)r.meta.append(make('span','','· '+prettyDate(r.date)));
    if(!r.book){const f=make('div','bp-card-footer');const b=make('button','bp-bookmark');b.type='button';b.innerHTML=iconMark;const label=make('span','','Salvar');b.append(label);f.append(b);c.append(f);r.book=b;r.bookLabel=label;
      b.addEventListener('click',()=>{if(saved.has(r.key))saved.delete(r.key);else saved.add(r.key);store();render(false);if(r.el.hidden)savedBtn.focus({preventScroll:true});});}
    if(r.kind==='ferramenta'){const sp=$$('a > span',c).at(-1);if(sp)sp.textContent='Usar a ferramenta →';}
    r.search=normalize([r.title,r.label,r.description,r.theme,areaNames.get(r.area),r.area,r.kind].join(' '));
    syncBookmark(r);motion.add(c);
  }
  function syncBookmark(r){const on=saved.has(r.key);r.book.setAttribute('aria-pressed',String(on));r.book.setAttribute('aria-label',(on?'Remover dos salvos: ':'Salvar: ')+r.title);r.bookLabel.textContent=on?'Salvo':'Salvar';}
  function registerCard(c,s){
    const a=$('a[href]',c), h=a&&$('h3',a);if(!a||!h)return;
    const href=a.getAttribute('href'), key=keyOf(href);if(!key)return;
    if(records.has(key)){c.hidden=true;return;}
    const label=text($('span',a)), guide=s.el.hasAttribute('data-bp-guides');const area=c.dataset.bpArea||pathArea(href,guide)||s.area||'outros';
    if(!areaNames.has(area))areaNames.set(area,labels[area]||s.name);
    const r={key,el:c,link:a,section:s,title:text(h),label,description:text($('p',a)),theme:'',date:dateOK(c.dataset.bpDate)?c.dataset.bpDate:'',kind:guide?'guia':guessKind(href,label,c),area,ordinal:ordinal++,static:true};
    s.items.push(r);records.set(key,r);decorate(r);
  }
  for(const sec of Array.from(main.children).filter(e=>e.matches('section[id]'))){
    const g=Array.from(sec.children).find(e=>e.matches('div.grid'));if(!g)continue;
    const first=$('article a[href]',g), area=sec.hasAttribute('data-bp-guides')?'':knownIds[sec.id]||pathArea(first?.getAttribute('href'))||sec.id;
    const s=registerSection(sec,area);for(const c of Array.from(g.children).filter(e=>e.matches('article')))registerCard(c,s);
  }
  function addFromIndex(item){
    if(!item||typeof item!=='object'||typeof item.url!=='string'||typeof item.titulo!=='string'||!item.titulo.trim())return;
    const guide=item.tipo==='landing', href=contentURL(item.url,guide), key=keyOf(href);if(!href||!key)return;
    const area=typeof item.area==='string'&&/^[a-z0-9_-]{1,70}$/i.test(item.area)?item.area:pathArea(href,guide)||'outros';
    const title=item.titulo.trim(), label=typeof item.rotulo==='string'?item.rotulo:'Publicação jurídica', date=dateOK(item.data)?item.data:'', theme=typeof item.tese==='string'?item.tese.replace(/-/g,' '):'';
    const kind=guide?'guia':item.tipo==='ferramenta'||/^\/ferramentas\//.test(local(href)?.pathname||'')?'ferramenta':'artigo';
    const old=records.get(key);
    if(!areaNames.has(area))areaNames.set(area,labels[area]||area.replace(/[-_]/g,' '));
    if(old){old.date=date||old.date;old.theme=theme;old.kind=kind;old.area=area;
      // HTML from a CMS publication is authoritative; index titles enrich older manual cards.
      if(!old.el.hasAttribute('data-sba-cms')){old.title=title;$('h3',old.link).textContent=title;old.link.href=href;}
      if(!old.description&&typeof item.descricao==='string'){old.description=item.descricao;old.link.insertBefore(make('p','',old.description),old.link.lastElementChild);}
      decorate(old);return;}
    const s=guide?sections.get($('#guias-juridicos')):ensureSection(area);if(!s)return;const c=make('article','group h-full');c.dataset.bpSource='indice';const a=make('a');a.href=href;
    const img=imgURL(item.imagem);if(img){const im=make('img');im.src=img;im.alt='';im.loading='lazy';im.decoding='async';im.addEventListener('error',()=>im.remove(),{once:true});a.append(im);}
    const description=typeof item.descricao==='string'?item.descricao.trim():'';
    a.append(make('span','',label),make('h3','',title));if(description)a.append(make('p','',description));a.append(make('span','',kind==='guia'?'Explorar guia →':kind==='ferramenta'?'Usar a ferramenta →':'Ler o artigo →'));c.append(a);s.grid.append(c);
    const r={key,el:c,link:a,section:s,title,label,description,theme,date,kind,area,ordinal:ordinal++,static:false};s.items.push(r);records.set(key,r);decorate(r);
  }
  function populateAreas(){const prev=state.area;areaSel.replaceChildren(new Option('Todas as áreas',''));[...areaNames].sort((a,b)=>a[1].localeCompare(b[1],'pt-BR')).forEach(([k,v])=>areaSel.add(new Option(v,k)));if([...areaSel.options].some(o=>o.value===prev))areaSel.value=prev;else state.area='';}
  function metrics(){const all=[...records.values()];const count=k=>all.filter(r=>r.kind===k).length;for(const [k,v] of Object.entries({articles:count('artigo'),tools:count('ferramenta'),areas:new Set(all.map(r=>r.area)).size})){const el=$(`[data-bp-stat="${k}"]`);if(el)el.textContent=v;}
    $$('[data-bp-area-shortcut]').forEach(a=>{const area=knownIds[a.dataset.bpAreaShortcut]||a.dataset.bpAreaShortcut;const count=all.filter(r=>r.area===area&&r.kind!=='guia').length;const el=$('[data-bp-count]',a);if(el){el.textContent=count?`${count}`:'';el.hidden=!count;}const s=[...sections.values()].find(s=>s.area===area&&!s.el.hasAttribute('data-bp-guides'));if(s&&count)a.href='#'+s.el.id;});}
  const collator=new Intl.Collator('pt-BR',{sensitivity:'base'});
  function match(r){return (!state.area||r.area===state.area)&&(!state.type||r.kind===state.type)&&(!state.saved||saved.has(r.key))&&normalize(state.q).split(/\s+/).filter(Boolean).every(t=>r.search.includes(t));}
  function order(a,b){if(state.sort==='alpha')return collator.compare(a.title,b.title)||a.ordinal-b.ordinal;if(state.sort==='recent')return b.date.localeCompare(a.date)||a.ordinal-b.ordinal;return a.ordinal-b.ordinal;}
  function render(resetLimits=true){
    let total=0,shown=0;
    for(const s of sections.values()){
      if(resetLimits)s.limit=6;
      const matching=s.items.filter(match).sort(order);total+=matching.length;
      const visible=new Set(matching.slice(0,s.limit));shown+=visible.size;
      // Reorder the actual static nodes (no duplicated links or inaccessible cloned cards).
      const ordered=[...matching,...s.items.filter(r=>!visible.has(r)&&!matching.includes(r))];
      const current=Array.from(s.grid.children).filter(e=>e.matches('article')&&records.has(keyOf($('a',e)?.getAttribute('href'))));
      if(ordered.some((r,i)=>r.el!==current[i])){const frag=document.createDocumentFragment();ordered.forEach(r=>frag.append(r.el));s.grid.append(frag);}
      s.el.hidden=matching.length===0;
      s.items.forEach(r=>{const hidden=!visible.has(r);if(r.el.hidden!==hidden){r.el.hidden=hidden;motion.reset(r.el);}syncBookmark(r);});
      if(s.count)s.count.textContent=`${matching.length} ${matching.length===1?'conteúdo':'conteúdos'}`;
      s.more.hidden=matching.length<=s.limit;s.moreButton.textContent=`Ver mais ${Math.min(6,matching.length-s.limit)} ${matching.length-s.limit===1?'conteúdo':'conteúdos'} (${matching.length-s.limit} restantes)`;
    }
    result.textContent=`${total} ${total===1?'conteúdo encontrado':'conteúdos encontrados'}${shown<total?' · '+shown+' exibidos':''}`;
    empty.hidden=total!==0;$('#bp-saved-count').textContent=[...records.values()].filter(r=>saved.has(r.key)).length;
    savedBtn.setAttribute('aria-pressed',String(state.saved));
    $$('[data-bp-area-shortcut]').forEach(a=>{const k=knownIds[a.dataset.bpAreaShortcut]||a.dataset.bpAreaShortcut;a.toggleAttribute('data-bp-selected',state.area===k);if(state.area===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
  }
  function clear(){Object.assign(state,{q:'',area:'',type:'',sort:'recent',saved:false});query.value='';areaSel.value='';typeSel.value='';sortSel.value='recent';render();}
  populateAreas();metrics();render();explorer.hidden=false;
  query.addEventListener('input',()=>{state.q=query.value;render();});$('#bp-search-form').addEventListener('submit',e=>{e.preventDefault();state.q=query.value;render();});
  areaSel.addEventListener('change',()=>{state.area=areaSel.value;render();});typeSel.addEventListener('change',()=>{state.type=typeSel.value;render();});sortSel.addEventListener('change',()=>{state.sort=sortSel.value;render();});
  savedBtn.addEventListener('click',()=>{state.saved=!state.saved;render();});resetBtn.addEventListener('click',clear);$('#bp-empty-reset').addEventListener('click',()=>{clear();query.focus();});
  $$('[data-bp-area-shortcut]').forEach(a=>a.addEventListener('click',e=>{const k=knownIds[a.dataset.bpAreaShortcut]||a.dataset.bpAreaShortcut;if(![...records.values()].some(r=>r.area===k))return;e.preventDefault();clear();state.area=k;areaSel.value=k;render();main.scrollIntoView({behavior:mq.matches?'instant':'smooth'});}));
  // Direct anchors used by articles remain visible even after filters.
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a||e.defaultPrevented||a.hasAttribute('data-bp-area-shortcut'))return;const target=document.getElementById(a.hash.slice(1));if(target?.hidden)clear();});
  window.addEventListener('hashchange',()=>{const target=document.getElementById(location.hash.slice(1));if(target?.hidden){clear();target.scrollIntoView({block:'start'});}});
  const menu=$('.bp-menu');menu?.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;$('summary',menu).focus();}});document.addEventListener('click',e=>{if(menu?.open&&!menu.contains(e.target))menu.open=false;});
  $$('.bp-heading,.bp-area-tile,.bp-portal-card,.bp-contact').forEach(motion.add);
  const top=$('#bp-top');let frame=0;function scroll(){frame=0;const max=document.documentElement.scrollHeight-window.innerHeight;document.body.style.setProperty('--bp-progress',String(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0));top.hidden=window.scrollY<550;}
  function queue(){if(!frame)frame=requestAnimationFrame(scroll);}window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);top.addEventListener('click',()=>window.scrollTo({top:0,behavior:mq.matches?'instant':'smooth'}));scroll();
  // The v1 index is already generated by the existing CMS. Do not overwrite it manually.
  (async()=>{let timer;try{const ctrl=new AbortController();timer=setTimeout(()=>ctrl.abort(),6000);const r=await fetch('/publicacoes/indice.json',{cache:'no-cache',credentials:'same-origin',signal:ctrl.signal});if(!r.ok)throw Error('index HTTP');const d=await r.json();if(d.versao!==1||!Array.isArray(d.itens))throw Error('index format');d.itens.forEach(addFromIndex);populateAreas();metrics();render(false);queue();}catch{$('#bp-index-note').hidden=false;}finally{clearTimeout(timer);document.body.dataset.bpIndex='ready';}})();
})();
