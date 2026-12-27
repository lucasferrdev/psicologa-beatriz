// Monta o pedido de contato e abre o e-mail da pessoa
{
const $=i=>document.getElementById(i),para='beatrizspimentelpsi@gmail.com';
const texto=()=>{const v=i=>$(i).value.trim();return `Olá, Beatriz! Vim pelo seu site e gostaria de pedir contato para atendimento on-line.\n\nNome: ${v('nome')}\nIdade: ${v('idade')}`+(v('horario')?`\nMelhores horários: ${v('horario')}`:'')+(v('msg')?`\nPergunta: ${v('msg')}`:'')+(+v('idade')<18?'\n\nTenho menos de 18 anos e sei que um responsável precisa autorizar o atendimento.':'')};
const diz=t=>$('aviso').textContent=t;
$('pedido').addEventListener('submit',e=>{e.preventDefault();location.href=`mailto:${para}?subject=${encodeURIComponent('Pedido de contato pelo site')}&body=${encodeURIComponent(texto())}`;diz(`Confira o seu e-mail e toque em enviar. Se ele não abriu, copie o pedido e mande para ${para}.`)});
$('copiar').addEventListener('click',async()=>{if(!$('pedido').reportValidity())return;try{await navigator.clipboard.writeText(texto());diz(`Pedido copiado. Agora é só colar em um e-mail para ${para}.`)}catch{diz(`Não consegui copiar. Escreva para ${para}.`)}});
}
