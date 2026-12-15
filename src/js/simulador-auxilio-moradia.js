/* SBA | Motor de cálculo v1.0. Sem rede, sem DOM, valores em centavos. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SBAAuxilio=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){'use strict';
 const parseMonth=s=>{if(typeof s!=='string'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(s))throw Error('Mês inválido.');const [y,m]=s.split('-').map(Number);if(y<1900||y>2200)throw Error('Ano inválido.');return y*12+m-1;};
 const month=n=>`${Math.floor(n/12)}-${String(n%12+1).padStart(2,'0')}`;
 const cents=v=>{if(v===''||v===null||v===undefined||!Number.isFinite(Number(v))||Number(v)<0||Number(v)>1000000)throw Error('Valor monetário inválido.');return Math.round(Number(v)*100);};
 const transition=parseMonth('2025-10');
 function period(start,end,reference){const a=parseMonth(start),b=parseMonth(end),r=parseMonth(reference);if(a>b||b>r||b-a>=120)throw Error('Confira as datas: o período deve ter até 120 meses e não pode estar no futuro.');return Array.from({length:Math.max(0,Math.min(b,r-1)-a+1)},(_,i)=>month(a+i));}
 function calculate(p){const r=parseMonth(p.reference), months=period(p.start,p.end,p.reference);const approval=p.approval==='approved'?parseMonth(p.approvalMonth):null;if(approval!==null&&approval>r)throw Error('Deferimento posterior à referência.');if(!['public','private','unknown'].includes(p.institutionType))throw Error('Tipo de instituição inválido.');const rows=months.map(m=>{const n=parseMonth(m),o=p.overrides?.[m]||{},salary=cents(o.salary??p.salary),paid=cents(o.paid??p.paid??0),housing=o.housing??p.housing;let reason='',before=0,after=0,rate='—';
 if(p.institutionType==='public'&&n<r-60)reason='Fora da janela ilustrativa de 60 meses';
 else if(housing==='yes')reason='Moradia disponibilizada';
 else if(housing!=='no')reason='Oferta de moradia a confirmar';
 else if(n===transition){if(p.transition==='prorate'){before=Math.round(salary*30/100*20/31);rate='30% × 20/31';reason='Outubro: pró-rata ilustrativo anterior ao decreto';}else reason='Outubro de 2025: transição reservada à análise';}
 else if(n<transition){before=Math.round(salary*30/100);rate='30%';reason='Referência TNU';}
 else if(approval!==null&&n>approval){after=Math.round(salary*10/100);rate='10%';reason='Mês posterior ao deferimento';}
 else reason=approval===null?'Sem deferimento confirmado':'Antes do mês seguinte ao deferimento';
 const gross=before+after,deducted=Math.min(gross,paid),net=gross-deducted;return {month:m,salary,paid,deducted,before,after,gross,net,rate,reason,included:gross>0};});
 const sum=k=>rows.reduce((s,x)=>s+x[k],0);return {rows,before:sum('before'),after:sum('after'),gross:sum('gross'),deducted:sum('deducted'),net:sum('net'),included:rows.filter(x=>x.included).length,excluded:rows.filter(x=>!x.included).length,currentOmitted:parseMonth(p.end)===r,reference:p.reference,cutoff:month(r-60)};}
 return {calculate,period,parseMonth,month,cents};
});
