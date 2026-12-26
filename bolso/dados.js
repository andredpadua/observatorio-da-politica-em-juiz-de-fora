/* No seu bolso, Juiz de Fora. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, água e combustível na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 6", "detalhe": "Eram R$ 3,75 desde 2019, uma alta de 60%. O saldo antigo do cartão paga a tarifa velha até 19 de janeiro. O Domingão de Busão e o passe livre estudantil continuam.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/23-12-2026/saldo-de-cartao-e-vale-transporte.html", "periodo": "Desde 21/12/2026"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "10%", "detalhe": "Para pagamento de 8 de janeiro a 5 de fevereiro, em imóvel sem dívida. Sem desconto, até 10 parcelas, todo dia 20, a partir de 20 de março. Vale também para a taxa de lixo e a de iluminação.", "fonte": "Diário Oficial de Juiz de Fora", "url": "https://www.pjf.mg.gov.br/e_atos/e_atos_vis.php?id=149356", "periodo": "IPTU 2027"},
  {"rotulo": "Teto de alta do valor venal", "valor": "4,58%", "detalhe": "O valor do imóvel usado no cálculo do IPTU não pode subir mais que a inflação, salvo reforma, ampliação ou correção de cadastro.", "fonte": "Itatiaia", "url": "https://www.itatiaia.com.br/juizdefora/apos-sancao-de-lei-iptu-2027-tera-aumento-de-458-em-juiz-de-fora/", "periodo": "IPTU 2027"},
  {"rotulo": "Reajuste da conta de água", "valor": "7,99%", "detalhe": "Aumento da Cesama para água e esgoto, em todas as faixas de consumo.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/01-05-2026/conta-de-agua-mais-cara-em-juiz-de-fora.html", "periodo": "Desde 1º/5/2026"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,68", "detalhe": "Preço médio em 17 postos, de R$ 6,09 a R$ 6,79. O etanol sai em média por R$ 4,79.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/juiz-de-fora", "periodo": "14 e 15/12/2026"}
 ],
 "agenda": [
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-08", "rotulo": "8 jan 2027", "evento": "Começa o prazo para pagar o IPTU à vista com 10% de desconto.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/24-12-2026/iptu-2027-em-juiz-de-fora-tera-desconto-de-10-para-pagamento-a-vista.html"},
  {"data": "2027-01-19", "rotulo": "19 jan 2027", "evento": "Último dia para usar o saldo do cartão de ônibus com a tarifa de R$ 3,75.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/23-12-2026/saldo-de-cartao-e-vale-transporte.html"},
  {"data": "2027-02-05", "rotulo": "5 fev 2027", "evento": "Último dia do desconto de 10% no IPTU à vista.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/24-12-2026/iptu-2027-em-juiz-de-fora-tera-desconto-de-10-para-pagamento-a-vista.html"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-03-20", "rotulo": "20 mar 2027", "evento": "Vence a primeira parcela do IPTU, que pode ser dividido em até 10 vezes. Se cair em dia não útil, passa para o seguinte.", "fonte": "Diário Oficial de Juiz de Fora", "url": "https://www.pjf.mg.gov.br/e_atos/e_atos_vis.php?id=149356"}
 ],
 "noticias": [
  {"tag": "IPTU", "titulo": "IPTU de 2027 vira lei, com 10% de desconto à vista", "resumo": "A Lei 15.553 foi publicada em 23/12. O valor venal não pode subir mais de 4,58%, a inflação do período. A prefeita vetou o trecho que ligava o prazo de contestação à divulgação dos dados do cálculo.", "angulo": "Só tem o desconto quem não deve nada do imóvel na data do pagamento. A Câmara ainda vai analisar o veto.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/24-12-2026/iptu-2027-em-juiz-de-fora-tera-desconto-de-10-para-pagamento-a-vista.html", "data": "2026-12-23"},
  {"tag": "Ônibus", "titulo": "Passagem de ônibus sobe de R$ 3,75 para R$ 6", "resumo": "O aumento de 60% vale desde 21 de dezembro, depois que o Tribunal de Justiça derrubou as decisões que o barravam. Acaba o congelamento que vinha de 2019.", "angulo": "Quem usa dois ônibus por dia, 22 dias por mês, passa a gastar R$ 99 a mais, em cálculo do observatório.", "fonte": "Tribuna de Minas", "url": "https://tribunademinas.com.br/noticias/cidade/21-12-2026/tarifa-de-onibus-ja-e-de-r-6-em-juiz-de-fora.html", "data": "2026-12-21"}
 ]
};
