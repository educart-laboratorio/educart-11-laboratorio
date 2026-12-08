'use strict';
const fs = require('node:fs');
const path = require('node:path');
const rules = [
 ["ela deixa claro que o verdadeiro golpe não está na infidelidade, mas na indiferença absoluta de quem já não sente mais amor algum.", "ela deixa claro que a indiferença de quem deixou de amar machuca mais do que a traição."],
 [
  "Ainda não há uma fotografia individualmente atribuída a este artista, por isso não escolhemos um retrato sem comprovação.",
  "Retrato individual a confirmar. Publicamos apenas fotos com identificação verificada."
 ],
 [
  "Monólogo individual ainda não vinculado ao perfil.",
  "Monólogo individual com vínculo pendente no perfil."
 ],
 [
  "Monólogo ainda não vinculado",
  "Monólogo com vínculo pendente"
 ],
 [
  "A existência de monólogo refere-se ao catálogo atual, não à carreira completa do artista.",
  "A indicação de monólogo considera apenas o catálogo atual."
 ],
 [
  "Isso não reserva uma vaga.",
  "A reserva depende da confirmação da equipe."
 ],
 [
  "A entrada no grupo depende de aprovação e não reserva vaga.",
  "A entrada no grupo depende de aprovação. A reserva é confirmada pela equipe em uma etapa separada."
 ],
 [
  "Acervo coletivo da atividade; não indica a presença de Aline em cada imagem.",
  "Acervo coletivo da atividade, com registros gerais da turma."
 ],
 [
  "ela não substitui a confirmação institucional dos critérios de ingresso.",
  "os critérios de ingresso são confirmados pela instituição."
 ],
 [
  "A manifestação de interesse não garante vaga.",
  "A disponibilidade da vaga é confirmada pela equipe após o contato."
 ],
 [
  "a manifestação de interesse não garante seleção.",
  "a seleção é definida pela produção em etapa separada."
 ],
 [
  "A participação não garante seleção.",
  "A produção decide quem será selecionado após esta etapa."
 ],
 [
  "A participação não gera matrícula automática no Curso Formador.",
  "A matrícula no Curso Formador é um processo separado."
 ],
 [
  "Acompanhe novas chamadas; não são inscrições abertas confirmadas.",
  "Acompanhe novas chamadas. As inscrições ficam sujeitas à confirmação dos organizadores."
 ],
 [
  "pessoas que não cursam os dois anos",
  "pessoas de fora do Curso Formador"
 ],
 [
  "a realização de ambas ainda não foi confirmada separadamente.",
  "a confirmação individual de cada sessão está pendente."
 ],
 [
  "As formações em planejamento não têm turma, docente ou data confirmados.",
  "Nas formações em planejamento, turma, docente e data seguem a confirmar."
 ],
 [
  "As orientações de preparação são sugestões, não substituem o regulamento.",
  "Use as orientações como sugestões e siga o regulamento oficial."
 ],
 [
  "Créditos fotográficos individuais não informados nos materiais de origem.",
  "Créditos fotográficos individuais ausentes nos materiais de origem."
 ],
 [
  "de quem já não sente mais amor",
  "de quem deixou de sentir amor"
 ],
 [
  "EXEMPLO DE LAYOUT · NÃO É UMA OFERTA",
  "EXEMPLO DE LAYOUT · MERAMENTE ILUSTRATIVO"
 ],
 [
  "NÃO GRAVA INTERESSE, NÃO CONSULTA O BANCO AO VIVO, NÃO EXECUTA MATRÍCULAS OU COBRANÇAS.",
  "SIMULAÇÃO SEM REGISTRO DE INTERESSE, CONSULTA AO BANCO, MATRÍCULA OU COBRANÇA."
 ],
 [
  "que o verdadeiro golpe não está na infidelidade, mas na indiferença absoluta",
  "que o verdadeiro golpe vem da indiferença, mais que da infidelidade,"
 ],
 [
  "ele questiona se o seu próximo destino não seria o circo",
  "ele se pergunta se seu próximo destino seria o circo"
 ],
 [
  "Inscrições ainda não abertas.",
  "Abertura das inscrições a confirmar."
 ],
 [
  "Interesse não reserva vaga.",
  "A reserva exige confirmação da equipe."
 ],
 [
  "Manifestar interesse não confirma vaga nem pagamento.",
  "Vaga e pagamento são confirmados pela equipe após o contato."
 ],
 [
  "para atores e não atores",
  "para pessoas com ou sem experiência em atuação"
 ],
 [
  "Não informados no cartaz.",
  "Ausentes no cartaz."
 ],
 [
  "Não necessariamente.",
  "Depende da formação."
 ],
 [
  "Não é necessário comprovar experiência como ator.",
  "A vaga aceita pessoas sem comprovação de experiência em atuação."
 ],
 [
  "Não é necessário ter experiência comprovada como ator",
  "Experiência comprovada em atuação é opcional"
 ],
 [
  "Não é transcrição do vídeo.",
  "Síntese editorial do vídeo."
 ],
 [
  "Não. No Curso Formador",
  "A confirmação vem em uma etapa separada. No Curso Formador"
 ],
 [
  "O anúncio não informa a produção, remuneração ou datas de gravação.",
  "Produção, remuneração e datas de gravação estão ausentes do anúncio."
 ],
 [
  "O cadastro de interesse não reserva uma vaga.",
  "A reserva depende de confirmação da equipe, após o cadastro de interesse."
 ],
 [
  "O contato não efetiva matrícula, não reserva vaga e não realiza cobrança.",
  "O contato serve apenas para atendimento. Matrícula, reserva e cobrança são etapas separadas."
 ],
 [
  "Para quem não tem essa condição",
  "Para o público geral"
 ],
 [
  "Participar de uma formação especial não garante vaga, matrícula ou o benefício reservado a estudantes do curso de dois anos.",
  "Vaga e matrícula no Curso Formador seguem processo próprio. O benefício é reservado a estudantes do curso de dois anos."
 ],
 [
  "Preços exemplificam formatos ratificados, não ofertas abertas.",
  "Preços ilustram formatos ratificados. A oferta depende da abertura das inscrições."
 ],
 [
  "Que saiba nadar e não tenha medo de mar",
  "Que saiba nadar e se sinta à vontade no mar"
 ],
 [
  "Que saibam nadar e não tenham medo do mar",
  "Que saibam nadar e se sintam à vontade no mar"
 ],
 [
  "promessa não cumprida",
  "promessa que ficou por cumprir"
 ],
 [
  "Seu checklist é salvo neste navegador; não há cadastro, envio de dados nem sincronização entre aparelhos nesta prévia.",
  "Seu checklist fica salvo apenas neste navegador, sem cadastro, envio de dados ou sincronização entre aparelhos."
 ],
 [
  "São ilustrações institucionais e não representam necessariamente a formação descrita.",
  "As imagens são ilustrações institucionais; a formação descrita pode ter registros diferentes."
 ],
 [
  "Uma modalidade não equivale à outra.",
  "As duas modalidades têm propostas distintas."
 ],
 [
  "Não foi possível abrir o EducART. Atualize a página para tentar novamente.",
  "Erro ao abrir a EducART. Atualize a página para tentar novamente."
 ],
 [
  "Entendo que esta mensagem é um pedido de atendimento e não confirma matrícula, vaga ou pagamento.",
  "Entendo que esta mensagem é um pedido de atendimento. Matrícula, vaga e pagamento exigem confirmação da equipe."
 ],
 [
  "Não basta apresentar um espetáculo ou vídeo: a proposta precisa atender à modalidade",
  "A proposta precisa atender à modalidade"
 ],
 [
  "O credenciamento não garante convocação nem pagamento automático.",
  "Convocação e pagamento dependem de etapas posteriores ao credenciamento."
 ],
 [
  "posição exata na foto não delimitada",
  "posição exata na foto a confirmar"
 ],
 [
  "Ficha técnica não informada na fonte.",
  "Ficha técnica ausente na fonte."
 ],
 [
  "Ainda não há fotos publicadas.",
  "Fotos aguardam publicação."
 ],
 [
  "Ainda não há vídeos publicados.",
  "Vídeos aguardam publicação."
 ],
 [
  "Ainda não há trabalhos publicados.",
  "Trabalhos aguardam publicação."
 ],
 [
  "Casting de longa · local não informado",
  "Casting de longa · local a confirmar"
 ],
 [
  "Retrato individual não disponível",
  "Retrato individual indisponível"
 ],
 [
  "Não consegui iniciar esta faixa. Tente tocar novamente.",
  "Falha ao iniciar a faixa. Tente tocar novamente."
 ],
 [
  "acessibilidade não informadas no anúncio",
  "acessibilidade ausentes do anúncio"
 ],
 [
  "Ingresso não informado",
  "Informação de ingresso indisponível"
 ],
 [
  "Horário não informado",
  "Horário indisponível"
 ],
 [
  "Não deu para carregar mais fotos.",
  "Falha ao carregar mais fotos."
 ],
 [
  "O registro não é automático.",
  "O registro depende de solicitação e análise."
 ],
 [
  "Se não reproduzir, abrir vídeo original",
  "Em caso de falha, abra o vídeo original"
 ],
 [
  "Possibilidade de ocupação de espaço cultural; não é automaticamente uma bolsa, cachê ou custeio de viagem.",
  "Possibilidade de ocupação de espaço cultural. Bolsa, cachê ou custeio de viagem dependem de previsão expressa."
 ],
 [
  "Cercada por vozes que não compreendia",
  "Cercada por vozes incompreensíveis"
 ],
 [
  "cujo cartaz não informa o local da filmagem.",
  "com local de filmagem ausente do cartaz."
 ],
 [
  "A gravação não inclui direção no dia.",
  "A gravação é feita sem direção no dia."
 ],
 [
  "não indicam matrícula ativa nem conclusão",
  "são independentes de matrícula ativa ou conclusão"
 ],
 [
  "Não é verba para fotografar um espetáculo novo; o foco é pesquisa",
  "Em vez de financiar fotos de um espetáculo novo, o foco é pesquisa"
 ],
 [
  "As respostas não são enviadas ao banco",
  "As respostas ficam no seu navegador"
 ],
 [
  "diante de expectativas que já não aceita.",
  "diante de expectativas que passou a rejeitar."
 ],
 [
  "Participar de uma Formação Especial não dá matrícula automática no Curso Formador.",
  "A matrícula no Curso Formador é um processo separado."
 ],
 [
  "A habilitação não assegura contratação.",
  "A contratação depende de etapas posteriores à habilitação."
 ],
 [
  "não há vaga confirmada.",
  "a vaga fica sujeita à confirmação."
 ],
 [
  "Não informada",
  "Informação indisponível"
 ],
 [
  "alimento não perecível",
  "alimento de longa conservação"
 ],
 [
  "Fontes não informadas.",
  "Fontes indisponíveis."
 ],
 [
  "que ainda não foram confirmadas",
  "com confirmação pendente"
 ],
 [
  "Não equivale a cachê ou financiamento integral.",
  "O apoio limita-se aos itens previstos no edital."
 ],
 [
  "Não temos como verificar aqui se você enviou; não existe matrícula, protocolo ou reserva automática.",
  "Confira o envio na conversa do WhatsApp. Matrícula, protocolo e reserva dependem da confirmação da equipe."
 ],
 [
  "Não existe resposta errada.",
  "Toda resposta é bem-vinda."
 ],
 [
  "não há valor único informado aqui.",
  "o valor depende das condições do edital."
 ],
 [
  "isso não determina a remuneração do artista.",
  "a remuneração do artista segue as condições do festival."
 ],
 [
  "espaços não convencionais",
  "espaços alternativos"
 ],
 [
  "Não é uma seleção de projetos com repasse automático de recursos.",
  "Eventual repasse de recursos depende das condições da chamada."
 ],
 [
  "O navegador não permitiu salvar o progresso.",
  "O navegador bloqueou o salvamento do progresso."
 ],
 [
  "Não foi possível carregar o catálogo:",
  "Falha ao carregar o catálogo:"
 ],
 [
  "EXEMPLO DE LAYOUT · NÃO REAL",
  "EXEMPLO DE LAYOUT · SIMULAÇÃO"
 ],
 [
  "Vídeos individuais ainda não vinculados.",
  "Vídeos individuais com vínculo pendente."
 ],
 [
  "Fotografias individuais ainda não cadastradas.",
  "Fotografias individuais aguardam cadastro."
 ],
 [
  "Documento ainda não disponibilizado.",
  "Documento aguarda publicação."
 ],
 [
  "Retrato individual não cadastrado",
  "Retrato individual aguarda cadastro"
 ],
 [
  "e não foi conectada neste arquivo de demonstração.",
  "e está disponível apenas na navegação original."
 ],
 [
  "Não informado",
  "Informação indisponível"
 ],
 [
  "Este contato não confirma matrícula, vaga ou pagamento.",
  "Matrícula, vaga e pagamento exigem confirmação da equipe."
 ],
 [
  "desejos que não conseguiu realizar",
  "desejos que ficaram por realizar"
 ],
 [
  "Não assuma que o mesmo regulamento vale para todos os espaços.",
  "Confira o regulamento específico de cada espaço."
 ],
 [
  "Release profissional ainda não cadastrado.",
  "Release profissional aguarda cadastro."
 ],
 [
  "Não foi possível carregar.",
  "Falha ao carregar."
 ],
 [
  "Resumo não informado na fonte.",
  "Resumo ausente na fonte."
 ],
 [
  "o valor de R$ 766 mil divulgado refere-se ao programa global estimado, não a cada inscrito.",
  "O valor de R$ 766 mil é a estimativa total do programa."
 ],
 [
  "Valor de R$ 766 mil divulgado refere-se ao programa global estimado, não a cada inscrito.",
  "O valor de R$ 766 mil é a estimativa total do programa."
 ],
 [
  "programa global estimado, não a cada inscrito.",
  "programa global estimado; valores individuais seguem o edital."
 ],
 [
  "Esta faixa não pôde ser carregada.",
  "Falha ao carregar esta faixa."
 ],
 [
  "Duração: ${ev.espetaculo.duracao_minutos ? `${ev.espetaculo.duracao_minutos} min` : \"Não informada\"}",
  "Duração: ${ev.espetaculo.duracao_minutos ? `${ev.espetaculo.duracao_minutos} min` : \"Informação indisponível\"}"
 ],
 [
  "<p>Não. A Formação Adicional",
  "<p>São percursos diferentes. A Formação Adicional"
 ],
 [
  "<strong>Não.</strong>",
  "<strong>Depende da formação.</strong>"
 ]
].sort((a,b)=>b[0].length-a[0].length);
const root=process.argv[2]||'houston-palco02/site';
let changed=0;
function walk(dir) {
  for (const item of fs.readdirSync(dir,{withFileTypes:true})) {
    const file=path.join(dir,item.name);
    if (item.isDirectory()) {walk(file); continue;}
    if (!/\.(html|js|json|svg)$/.test(item.name)||item.name==='secretaria.html') continue;
    const original=fs.readFileSync(file,'utf8');
    let content=original;
    for (const [from,to] of rules) content=content.replaceAll(from,to);
    if (content!==original) {fs.unlinkSync(file);fs.writeFileSync(file,content);changed++;}
  }
}
walk(root);
console.log(changed+' arquivos com revisão editorial');
