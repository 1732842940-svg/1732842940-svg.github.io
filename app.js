const $=id=>document.getElementById(id),v=document.querySelector('video');
function play(){v.play().catch(()=>{})}
function choose(street){
const file=street?'street':'shift'
document.querySelectorAll('[data-film]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.film===file)))
if(v.getAttribute('src')!==file+'.mp4'){v.pause();v.poster=street?'night.png':'window.png';v.src=file+'.mp4';v.setAttribute('aria-label',street?'下班逛街实机':'开窗办案实机')}
$('seek').hidden=street
$('caption').textContent=street?'第一晚，周姐带新人认路。沿街熟悉四处场所，听她介绍明天能用上的道具。':'从梁主管训话到前三位来客。想直接看判案，可以跳到周姐带教。'
play()}
$('watch').onclick=()=>choose(false)
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>choose(b.dataset.film==='street'))
$('seek').onclick=()=>{v.currentTime=44;play()}
let second=false
$('query').onclick=()=>{$('real').textContent=second?'536':'401';$('query').disabled=true;$('query').textContent='已查验登记记录';$('answer').textContent='登记处启用的新号与递来的牌一致吗？'}
$('ticket').onsubmit=e=>{e.preventDefault()
if(!$('query').disabled){$('answer').textContent='只有来人的说法还不够。先点上方「查登记新号」。';return}
const correct=(e.submitter.value==='yes')===second
$('answer').textContent=(correct?'判断正确。':'再想想。')+(second?'登记新号也是 536。这一项没有矛盾，继续核查其他材料。':'421 和 401 对不上。附上补领记录，送复核。')
$('next').hidden=false;$('next').textContent=second?'再办一次':'叫下一位'}
$('next').onclick=()=>{second=!second;$('idno').textContent=second?'536':'421';$('real').textContent='未查';$('query').disabled=false;$('query').textContent='查登记新号　−7 分钟';$('next').hidden=true;$('answer').textContent='先对照登记处启用的新号，再决定是否拦下。';$('who').textContent=second?'另一位补领人':'补领申请';$('query').focus()}
;[[128,128],[123,128],[50,115]].forEach(([a,b],i)=>{$('bars').insertAdjacentHTML('beforeend','<div class="row">第'+'一二三'[i]+'周<div><b style="width:'+a/1.28+'%">'+a+'</b><b style="width:'+b/1.28+'%">'+b+'</b></div></div>')})
function score(){const on=$('gear').checked;$('sum').textContent='核籍 3 分 ＋ 双簿 2 分'+(on?' ＋ 套装 1 分':'');$('result').textContent=on?'6 / 6 分　通过':'5 / 6 分　未通过'}$('gear').onchange=score;score()
