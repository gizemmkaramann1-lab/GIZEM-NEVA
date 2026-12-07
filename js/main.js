const KEY='myLittleCornerEntriesV1';
const DEFAULT_READINGS=[
{id:1765123200001,type:'reading',title:'O ve Ben',category:'Necip Fazıl Kısakürek',date:'',description:'',status:'Okudum'},
{id:1765123200002,type:'reading',title:'Yaşamak',category:'Yu Hua',date:'',description:'',status:'Okudum'},
{id:1765123200003,type:'reading',title:'Sakar',category:'Alexandre Seurat',date:'',description:'',status:'Okudum'},
{id:1765123200004,type:'reading',title:'Var mısın?',category:'Doğan Cüceloğlu',date:'',description:'',status:'Okudum'},
{id:1765123200005,type:'reading',title:'Hakiki Mutluluğun Sırrı',category:'İmam Gazâlî',date:'',description:'',status:'Okudum'}
];
let entries=[];
try{entries=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
const MIGRATION_KEY=KEY+'_initialBooksAdded';
if(!localStorage.getItem(MIGRATION_KEY)){
  const existingTitles=new Set(entries.map(e=>(e.title||'').trim().toLocaleLowerCase('tr-TR')));
  entries=[...DEFAULT_READINGS.filter(e=>!existingTitles.has(e.title.toLocaleLowerCase('tr-TR'))),...entries];
  localStorage.setItem(KEY,JSON.stringify(entries));
  localStorage.setItem(MIGRATION_KEY,'1');
}
let type='blog';const $=id=>document.getElementById(id);$('year').textContent=new Date().getFullYear();$('menu').onclick=()=>$('navlinks').classList.toggle('open');document.querySelectorAll('.navlinks a').forEach(a=>a.onclick=()=>$('navlinks').classList.remove('open'));
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{type=b.dataset.type;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));$('statusField').style.display=type==='reading'?'flex':'none'});
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function dt(d){return d?new Date(d+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}):'Tarih eklenmedi'}
function tile(e){return '<article class="entry"><small>'+esc(e.category||'Kişisel not')+' · '+esc(dt(e.date))+'</small><h3>'+esc(e.title)+'</h3><p>'+esc(e.description||'Bu kayıt için henüz açıklama eklenmedi.')+'</p>'+(e.type==='reading'?'<small>'+esc(e.status)+'</small>':'')+'</article>'}
function group(id,t,msg){let a=entries.filter(e=>e.type===t);$(id).innerHTML=a.length?a.map(tile).join(''):'<div class="empty">'+msg+'</div>'}
function render(){group('readingList','reading','Henüz okuma kaydı eklenmedi. İlk kitabını içerik ekleme alanından ekleyebilirsin. ♡');group('workList','work','Henüz çalışma eklenmedi.');group('blogList','blog','İlk blog yazını eklediğinde burada görünecek.');$('manageList').innerHTML=entries.length?entries.map(e=>'<div class="manage-row"><span><b>'+esc(e.title)+'</b><br><small>'+esc(e.type)+' · '+esc(e.category||'Kategorisiz')+'</small></span><button data-del="'+e.id+'">Sil</button></div>').join(''):'<p class="hint">Henüz kayıt yok.</p>';document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('Bu kaydı silmek istiyor musun?')){entries=entries.filter(e=>e.id!==Number(b.dataset.del));save()}})}
function save(){localStorage.setItem(KEY,JSON.stringify(entries));render()}
$('entryForm').onsubmit=e=>{e.preventDefault();entries.unshift({id:Date.now(),type,title:$('title').value.trim(),category:$('category').value.trim(),date:$('date').value,description:$('description').value.trim(),status:$('status').value});save();e.target.reset()};render();
