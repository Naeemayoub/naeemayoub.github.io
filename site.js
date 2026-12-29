const $=id=>document.getElementById(id)
function menu(open){$('menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('open',open)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
let category='All',limit=5
function render(){
 const q=$('search').value.trim().toLowerCase()
 const list=papers.filter(p=>(category==='All'||p[1]===category)&&p.join(' ').toLowerCase().includes(q))
 $('filters').replaceChildren()
 for(const type of ['All','Journals','Conferences','Datasets']){
  const btn=document.createElement('button')
  btn.textContent=type+' '+papers.filter(p=>type==='All'||p[1]===type).length
  btn.setAttribute('aria-pressed',type===category)
  btn.onclick=()=>{category=type;limit=5;render()}
  $('filters').append(btn)
 }
 $('results').textContent=list.length?'':'No matches. Try another keyword or category.'
 for(const [year,type,title,venue,authors,url] of list.slice(0,limit)){
  const row=document.createElement('div');row.className='paper'
  const a=document.createElement('a'),p=document.createElement('p')
  a.textContent=title;a.href=url||'https://scholar.google.com/scholar?q='+encodeURIComponent(title)
  p.textContent=authors
  row.append(a,p,year+' · '+venue+(url?'':' · Search on Google Scholar'))
  $('results').append(row)
 }
 $('more').hidden=limit>=list.length
 $('more').style.display=limit>=list.length?'none':'inline-flex'
}
$('more').onclick=()=>{limit+=8;render()}
$('search').oninput=()=>{limit=5;render()}
document.querySelectorAll('[data-query]').forEach(a=>a.onclick=()=>{category='All';$('search').value=a.dataset.query;limit=5;render()})
render()
