/* Deputados e senadores da cidade: quem mora ou tem domicílio eleitoral aqui (com fonte), quem muda de casa e quem assume em 2027.
   Quem nasceu na cidade entra sozinho, pelos dados oficiais. Chave: casa-id do Observatório de Minas. */
const PARLAMENTARES = {
 mora: {
  "federais-220632": ["Domicílio eleitoral em Juiz de Fora", "Tribuna de Minas", "https://tribunademinas.com.br/noticias/politica/01-02-2023/seis-deputados-de-jf-serao-empossados-nesta-quarta.html?amp=1"],
  "federais-220625": ["Domicílio eleitoral em Juiz de Fora", "Tribuna de Minas", "https://tribunademinas.com.br/noticias/politica/01-02-2023/seis-deputados-de-jf-serao-empossados-nesta-quarta.html?amp=1"],
  "estaduais-26145": ["Domicílio eleitoral em Juiz de Fora", "Tribuna de Minas", "https://tribunademinas.com.br/noticias/politica/01-02-2023/seis-deputados-de-jf-serao-empossados-nesta-quarta.html?amp=1"],
  "estaduais-22521": ["Domicílio eleitoral em Juiz de Fora", "Tribuna de Minas", "https://tribunademinas.com.br/noticias/politica/01-02-2023/seis-deputados-de-jf-serao-empossados-nesta-quarta.html?amp=1"],
  "estaduais-26164": ["Domicílio eleitoral em Juiz de Fora", "Tribuna de Minas", "https://tribunademinas.com.br/noticias/politica/01-02-2023/seis-deputados-de-jf-serao-empossados-nesta-quarta.html?amp=1"],
  "estaduais-26062": ["Domicílio eleitoral em Juiz de Fora", "Tribuna de Minas", "https://tribunademinas.com.br/noticias/politica/01-02-2023/seis-deputados-de-jf-serao-empossados-nesta-quarta.html?amp=1"],
  "federais-98057": ["Domicílio eleitoral em Juiz de Fora em 2022", "Acessa.com", "https://www.acessa.com/colunistas/ricardo-ribeiro/2022/10/amp/99201-confira-os-candidatos-para-deputado-federal-e-estadual-eleitos-com-domicilio-em-juiz-de-fora.html"]
 },
 vai: {"federais-160758": "Eleito senador, assume em fevereiro de 2027", "estaduais-28869": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28860": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28862": "Eleito deputado federal, assume em fevereiro de 2027", "senadores-6337": "Governador eleito, deixa o Senado em janeiro de 2027"},
 novos: [
  {"nome": "Sargento Mello Casal", "cargo": "Deputado federal", "partido": "PL", "votos": 25090, "liga": "Vereador e com domicílio eleitoral em Juiz de Fora", "fonte": "Acessa.com", "url": "https://www.acessa.com/por-dentro-das-eleicoes/2026/10/341651-veja-quem-sao-os-deputados-federais-e-estaduais-eleitos-com-domicilio-em-juiz-de-fora.html", "quando": "1º de fevereiro de 2027"},
  {"nome": "Roberta Lopes", "cargo": "Deputada estadual", "partido": "PL", "votos": 63840, "liga": "Vereadora e com domicílio eleitoral em Juiz de Fora", "fonte": "Acessa.com", "url": "https://www.acessa.com/por-dentro-das-eleicoes/2026/10/341651-veja-quem-sao-os-deputados-federais-e-estaduais-eleitos-com-domicilio-em-juiz-de-fora.html", "quando": "1º de fevereiro de 2027"}
 ]
};
