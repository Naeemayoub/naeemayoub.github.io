const $=id=>document.getElementById(id)
function menu(open){$('menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('open',open)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
let category='All',limit=5
function render(){
 const q=$('search').value.trim().toLowerCase()
 const list=papers.filter(p=>(category==='All'||p[1]===category)&&p.join(' ').toLowerCase().includes(q))
 $('reset').hidden=!q && category==='All'
 $('filters').replaceChildren()
 const types=['All','Journals','Conferences','Datasets']
 for(const type of types){
  const btn=document.createElement('button')
  btn.textContent=type+' '+papers.filter(p=>type==='All'||p[1]===type).length
  btn.setAttribute('aria-pressed',type===category)
  btn.onclick=()=>{category=type;limit=5;render();$('filters').children[types.indexOf(type)].focus({preventScroll:true})}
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
function selectPapers(type='All',query=''){
 category=type
 $('search').value=query
 limit=5
 render()
}
$('reset').onclick=()=>{selectPapers();$('search').focus()}
document.querySelectorAll('a[href="#library"]').forEach(link=>{
 link.onclick=()=>selectPapers(link.dataset.type,link.dataset.query)
 if(link.dataset.type) link.querySelector('strong').textContent=papers.filter(p=>p[1]===link.dataset.type).length
})
document.querySelectorAll('a[href="#students"]').forEach(link=>{
 link.onclick=()=>{$('students').open=true}
})
if(location.hash==='#students') $('students').open=true
render()

function showImpact(source, {date,totals}){
  if(!date || !totals) return
  const panel=$(source+'-impact')
  const rows=[...panel.querySelectorAll('dl > div')]
  const values=rows.map(row=>totals[row.querySelector('dt').textContent])
  const valid=n=>Number.isSafeInteger(n) && n>=0
  if(!values.some(valid)) return
  rows.forEach((row,i)=>{
    row.querySelector('dd').textContent=valid(values[i])?values[i].toLocaleString('en-US'):'—'
  })
  panel.querySelector('p').textContent=(source==='scholar'?'All time · ':'')+'As of '+date
}
// Scheduled updates are embedded in the deployed site by GitHub Actions.
const impactSnapshots = {} /* impact-data */
if($('impact')){
for(const [source,snapshot] of Object.entries(impactSnapshots)){
 if(!['scholar','scopus','wos'].includes(source)) continue
 if(source==='wos' && /^[A-Z]+-[0-9]+-[0-9]{4}$/.test(snapshot.rid)){
   $('wos-impact').querySelector('a').href='https://www.webofscience.com/wos/author/record/'+snapshot.rid
 }
 showImpact(source,snapshot)
}

$('impact-key').hidden=![...document.querySelectorAll('#impact dd')].some(cell=>cell.textContent==='—')
}
