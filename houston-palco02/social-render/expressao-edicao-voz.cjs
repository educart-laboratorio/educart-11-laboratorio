'use strict';
const fs=require('node:fs'), path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../site');
const file=path.join(root,'escola/catalogo/curso-de-expressao/index.html');
let html=fs.readFileSync(file,'utf8');
function change(before,after){
 if(html.includes(after))return;
 if(!html.includes(before))throw new Error('Ficha de Expressão: conteúdo de base não encontrado: '+before);
 html=html.replace(before,after);
}
const name='Curso de Expressão: Corpo, Voz, Mente e Emoção';
const description='Encontro de Voz com Felipe Bispo. 31 de janeiro de 2027, das 9h às 11h. Programação prevista na Casa Gameleira.';
change('<title>Curso de Expressão | Escola EducART</title>','<title>'+name+' | EducART</title>');
change('property="og:title" content="Curso de Expressão com Felipe Bispo | EducART"','property="og:title" content="'+name+' · Encontro de Voz | EducART"');
change('property="og:description" content="Encontro inaugural que integra corpo, voz, mente e emoção para explorar a expressão e o autoconhecimento. Em breve."','property="og:description" content="'+description+'"');
change('ENCONTRO INAUGURAL · EM BREVE','ENCONTRO DE VOZ · EM BREVE');
change('id="formation-sheet-name">Curso de Expressão</h1>','id="formation-sheet-name">'+name+'</h1>');
change('<p class="fss-educator">Felipe Bispo</p>','<p class="fss-educator">Felipe Bispo</p><p style="color:#ffe0a2;font-size:.87rem;margin:3px 0 5px">Convidado previsto: Marcelo Jardim (a confirmar)</p>');
change('Encontro inaugural que integra corpo, voz, mente e emoção para explorar a expressão e o autoconhecimento.</p>','Neste encontro, Felipe Bispo conduz duas horas de prática dedicadas à voz e à expressão.</p>');
change('<li>2 horas</li><li>10 vagas</li><li>Data a confirmar</li>','<li><time datetime="2027-01-31T09:00:00-03:00">Domingo, 31/01</time> · 9h às 11h</li><li>Casa Gameleira (a confirmar)</li><li>10 vagas</li>');
change('Um encontro para explorar corpo, voz, mente e emoção.</div>','Um encontro dedicado à voz e à expressão.</div>');
change('10 vagas previstas. A data ainda não foi confirmada.','10 vagas previstas. O Encontro de Voz está planejado para 31/01; a programação será confirmada pela equipe.');
html=html.replace(/href="https:\/\/wa\.me\/(\d+)\?text=[^"]+"/,(m,number)=>'href="https://wa.me/'+number+'?text='+encodeURIComponent('Olá, EducART! Tenho interesse no Encontro de Voz do Curso de Expressão, prevista para 31/01. Podem me avisar quando a programação for confirmada?')+'"');
const temp=file+'.voz-tmp';
fs.writeFileSync(temp,html);
fs.renameSync(temp,file);
