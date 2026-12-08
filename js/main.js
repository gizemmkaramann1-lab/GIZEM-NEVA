const KEY='myLittleCornerEntriesV1';
const DEFAULT_READINGS=[
{id:1765123200001,type:'reading',title:'O ve Ben',category:'Necip Fazıl Kısakürek',date:'',description:'Necip Fazıl’ın hayatına ve düşünce dünyasına yakından bakmamı sağladı. Anlatılanlar, insanın kendi yolculuğu üzerine düşünmesine vesile oluyor.',status:'Okudum'},
{id:1765123200002,type:'reading',title:'Yaşamak',category:'Yu Hua',date:'',description:'Hayatın zorlukları karşısında insanın ayakta kalma mücadelesini anlatıyor. Sade anlatımıyla yaşamın değerini hatırlatıyor.',status:'Okudum'},
{id:1765123200003,type:'reading',title:'Sakar',category:'Alexandre Seurat',date:'',description:'Bir çocuğun yaşadıkları üzerinden aile ve toplumun sorumluluğunu düşündürüyor. Duygusal yönü güçlü, etkileyici bir anlatı sunuyor.',status:'Okudum'},
{id:1765123200004,type:'reading',title:'Var mısın?',category:'Doğan Cüceloğlu',date:'',description:'Kendimizi tanımak ve potansiyelimizi keşfetmek üzerine düşündürüyor. Sorularıyla insanın kendi hayatına başka bir gözle bakmasını sağlıyor.',status:'Okudum'},
{id:1765123200005,type:'reading',title:'Hakiki Mutluluğun Sırrı',category:'İmam Gazâlî',date:'',description:'Mutluluğun yalnızca dış koşullarda aranamayacağını hatırlatıyor. İnsanın iç dünyası ve manevi yönü üzerine düşünmeye davet ediyor.',status:'Okudum'}
];
const DEFAULT_BLOG={id:1765123200010,type:'blog',title:'Neden Sosyal Hizmet?',category:'Kişisel yazı',date:'2026-12-07',description:'Sosyal Hizmet bölümünü seçerken beni en çok etkileyen şey, insanı merkeze alan ve zor zamanlardan geçen kişilerin hayatına dokunmayı amaçlayan bir alan olmasıydı. İnsanların yaşadıklarını anlamanın, onları yargılamadan dinlemenin ve ihtiyaç duydukları desteğe ulaşmalarına katkı sunmanın çok kıymetli olduğuna inanıyorum.\n\nHenüz yolun başındayım; derslerimde öğrendiklerimin yanında farklı çalışma alanlarını tanımak, kendimi geliştirmek ve zamanla hangi alanda daha faydalı olabileceğimi keşfetmek istiyorum. Özellikle çocuklarla ilgili çalışmalar ilgimi çekiyor.\n\nBenim için Sosyal Hizmet yalnızca bir bölüm değil; daha duyarlı, bilinçli ve faydalı biri olabilmek için çıktığım bir öğrenme yolculuğu. Bu köşede de bu yolculukta öğrendiklerimi, düşündüklerimi ve zamanla değişen bakış açımı paylaşmak istiyorum. ♡'};
const WOMEN_RIGHTS_POST={id:1796668800011,type:'blog',title:'Kadın ve Sosyal Haklar',category:'Sosyal Hizmet',date:'2026-12-07',description:'Kadınların toplumsal yaşamın her alanında eşit, özgür ve güvenli bir şekilde var olabilmesi, temel insan haklarının ve sosyal adaletin önemli bir parçasıdır. Eğitim, sağlık, çalışma hayatı, karar alma süreçlerine katılım ve şiddetten uzak bir yaşam kadınların eşit biçimde erişebilmesi gereken temel haklar arasındadır.\n\nSosyal Hizmet açısından kadınların yaşadığı sorunları yalnızca bireysel deneyimler olarak değil; toplumsal, ekonomik ve kültürel koşullarla birlikte değerlendirmek gerekir. Ayrımcılık, yoksulluk, bakım yükü ve şiddet gibi sorunlar kadınların fırsatlara erişimini kısıtlayabilir. Bu noktada sosyal hizmet uzmanlarının görevi; kadınları güçlendiren, haklara erişimlerini destekleyen ve ihtiyaç duydukları hizmetlerle buluşmalarını sağlayan çalışmalar yürütmektir.\n\nKadınların güçlenmesi, yalnızca kadınların değil, bütün toplumun güçlenmesidir. Eşitliğin bir ayrıcalık değil, herkes için güvence altına alınması gereken bir hak olduğunu unutmadan; dinleyen, destekleyen ve hak temelli çözümler üreten bir toplum için çalışmalıyız. ♡'};
const BOOK_COVERS={
'O ve Ben':'https://img.kitapyurdu.com/v1/getImage/fn%3A3103027/wi%3A800/wh%3Ac3d778e12',
'Yaşamak':'https://covers.openlibrary.org/b/isbn/9786056587887-L.jpg',
'Sakar':'https://productimages.hepsiburada.net/s/777/424-600/110000731463477.jpg',
'Var mısın?':'https://covers.openlibrary.org/b/isbn/9786057635839-L.jpg',
'Hakiki Mutluluğun Sırrı':'https://covers.openlibrary.org/b/isbn/9786259524368-L.jpg?default=false'
};
let entries=[];
try{entries=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
const MIGRATION_KEY=KEY+'_initialBooksAdded';
if(!localStorage.getItem(MIGRATION_KEY)){
 const existingTitles=new Set(entries.map(e=>(e.title||'').trim().toLocaleLowerCase('tr-TR')));
 entries=[...DEFAULT_READINGS.filter(e=>!existingTitles.has(e.title.toLocaleLowerCase('tr-TR'))),...entries];
 DEFAULT_READINGS.forEach(book=>{const found=entries.find(e=>(e.title||'').trim().toLocaleLowerCase('tr-TR')===book.title.toLocaleLowerCase('tr-TR'));if(found){if(!found.description)found.description=book.description;if(!found.category)found.category=book.category;if(!found.status)found.status=book.status;}});
 localStorage.setItem(KEY,JSON.stringify(entries));localStorage.setItem(MIGRATION_KEY,'1');
}
const BLOG_MIGRATION_KEY=KEY+'_firstBlogAdded';
if(!localStorage.getItem(BLOG_MIGRATION_KEY)){
 if(!entries.some(e=>e.type==='blog'&&e.title===DEFAULT_BLOG.title))entries.unshift(DEFAULT_BLOG);
 localStorage.setItem(KEY,JSON.stringify(entries));localStorage.setItem(BLOG_MIGRATION_KEY,'1');
}
const WOMEN_RIGHTS_MIGRATION_KEY=KEY+'_womenRightsPostAdded';
if(!localStorage.getItem(WOMEN_RIGHTS_MIGRATION_KEY)){
 if(!entries.some(e=>e.type==='blog'&&e.title===WOMEN_RIGHTS_POST.title)) entries.unshift(WOMEN_RIGHTS_POST);
 localStorage.setItem(KEY,JSON.stringify(entries));
 localStorage.setItem(WOMEN_RIGHTS_MIGRATION_KEY,'1');
}
const GOODWILL_POST={id:1796668800012,type:'blog',title:'İyi Niyetin Değeri',category:'Kişisel yazı',date:'2026-12-07',description:'Bence hayatta en önemli şeylerden biri iyi niyetli olmaktır. İnsanlara karşı güzel düşünceler beslemek ve elimizden geldiğince kimseyi kırmamaya çalışmak çok değerlidir.\\n\\nHerkesin hayatında zor zamanlar olabilir. Böyle zamanlarda bir insanın güzel bir sözü veya küçük bir davranışı bile bizi mutlu edebilir. Bazen farkında olmadan yaptığımız küçük iyilikler, başka birinin gününü güzelleştirebilir.\\n\\nİyi niyetli olmak her zaman her şeyin karşılığını beklemek demek değildir. Önemli olan, insanlara karşı içten ve samimi davranabilmektir. Çünkü bence insanın geride bıraktığı en güzel şeylerden biri, başkalarının kalbinde bıraktığı güzel izlerdir. ♡'};
const GOODWILL_MIGRATION_KEY=KEY+'_goodwillPostAdded';
if(!localStorage.getItem(GOODWILL_MIGRATION_KEY)){
 if(!entries.some(e=>e.type==='blog'&&e.title===GOODWILL_POST.title)) entries.unshift(GOODWILL_POST);
 localStorage.setItem(KEY,JSON.stringify(entries));
 localStorage.setItem(GOODWILL_MIGRATION_KEY,'1');
}
const DEFAULT_WORKS=[
{id:1796668800021,type:'work',title:'Gelişimsel Vaka İncelemesi',category:'İnsan Davranışı ve Sosyal Çevre',date:'2026-11-24',description:'21 aylık Sare’nin doğal ev ortamında gözlemlendiği; Freud, Erikson ve Piaget’nin gelişim kuramları çerçevesinde değerlendirildiği bireysel vaka incelemesi.'},
{id:1796668800022,type:'work',title:'Lagün Kadın Dayanışma Merkezi',category:'Sosyal Hizmet Kurumlarında Yönetim',date:'2026',description:'Küçükçekmece Belediyesi bünyesindeki Lagün Kadın Dayanışma Merkezi’nin hizmetleri, örgütsel yapısı, kurum gözlemi ve yönetim anlayışının ele alındığı grup araştırması.'}
];
const WORK_MIGRATION_KEY=KEY+'_assignmentsAdded';
if(!localStorage.getItem(WORK_MIGRATION_KEY)){
 const existingWork=new Set(entries.filter(e=>e.type==='work').map(e=>(e.title||'').trim().toLocaleLowerCase('tr-TR')));
 entries=[...DEFAULT_WORKS.filter(e=>!existingWork.has(e.title.toLocaleLowerCase('tr-TR'))),...entries];
 localStorage.setItem(KEY,JSON.stringify(entries));
 localStorage.setItem(WORK_MIGRATION_KEY,'1');
}
// Ödev kartlarını her açılışta kontrol et; daha önce boş kayıt oluşmuş olsa da görünür kalsın.
const workTitles=new Set(entries.filter(e=>e.type==='work').map(e=>(e.title||'').trim().toLocaleLowerCase('tr-TR')));
const missingWorks=DEFAULT_WORKS.filter(e=>!workTitles.has(e.title.toLocaleLowerCase('tr-TR')));
if(missingWorks.length){entries=[...missingWorks,...entries];localStorage.setItem(KEY,JSON.stringify(entries));}
let type='blog';const $=id=>document.getElementById(id);$('year').textContent=new Date().getFullYear();$('menu').onclick=()=>$('navlinks').classList.toggle('open');document.querySelectorAll('.navlinks a').forEach(a=>a.onclick=()=>$('navlinks').classList.remove('open'));
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{type=b.dataset.type;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));$('statusField').style.display=type==='reading'?'flex':'none'});
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function dt(d){return d?new Date(d+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}):''}
function tile(e){if(e.type==='reading'){const cover=BOOK_COVERS[e.title];return '<button class="book-card" type="button" data-book="'+e.id+'" aria-label="'+esc(e.title)+' kitabının değerlendirmesini aç">'+(cover?'<img class="book-cover" src="'+cover+'" alt="'+esc(e.title)+' kitap kapağı" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">':'')+'<span class="cover-fallback" '+(cover?'style="display:none"':'')+'><span>✧</span>'+esc(e.title)+'</span><span class="book-title">'+esc(e.title)+'</span><span class="book-author">'+esc(e.category||'')+'</span><span class="book-hint">Değerlendirmeyi oku ↗</span></button>'}return '<article class="entry"><small>'+esc(e.category||'Kişisel not')+(e.date?' · '+esc(dt(e.date)):'')+'</small><h3>'+esc(e.title)+'</h3><p>'+esc(e.description||'Bu kayıt için henüz açıklama eklenmedi.')+'</p></article>'}
function group(id,t,msg){let a=entries.filter(e=>e.type===t);$(id).innerHTML=a.length?a.map(tile).join(''):'<div class="empty">'+msg+'</div>'}
function openBook(e){const cover=BOOK_COVERS[e.title];$('bookDialog').innerHTML='<div class="book-dialog-inner"><button class="book-close" type="button" aria-label="Kapat">×</button>'+(cover?'<img class="dialog-cover" src="'+cover+'" alt="'+esc(e.title)+' kitap kapağı" onerror="this.style.display=\'none\'">':'')+'<div class="eyebrow">Okuma günlüğüm</div><h2>'+esc(e.title)+'</h2><p class="dialog-author">'+esc(e.category||'')+'</p><p class="dialog-review">'+esc(e.description||'Bu kitap için henüz değerlendirme eklenmedi.')+'</p><span class="dialog-status">'+esc(e.status||'Okudum')+'</span></div>';$('bookDialog').classList.add('open');$('bookDialog').setAttribute('aria-hidden','false');document.body.classList.add('dialog-open')}
function closeBook(){$('bookDialog').classList.remove('open');$('bookDialog').setAttribute('aria-hidden','true');document.body.classList.remove('dialog-open')}
function render(){group('readingList','reading','Henüz okuma kaydı eklenmedi. İlk kitabını içerik ekleme alanından ekleyebilirsin. ♡');group('workList','work','Henüz çalışma eklenmedi.');group('blogList','blog','İlk blog yazını eklediğinde burada görünecek.');$('manageList').innerHTML=entries.length?entries.map(e=>'<div class="manage-row"><span><b>'+esc(e.title)+'</b><br><small>'+esc(e.type)+' · '+esc(e.category||'Kategorisiz')+'</small></span><button data-del="'+e.id+'">Sil</button></div>').join(''):'<p class="hint">Henüz kayıt yok.</p>';document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('Bu kaydı silmek istiyor musun?')){entries=entries.filter(e=>e.id!==Number(b.dataset.del));save()}});document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{const book=entries.find(e=>e.id===Number(b.dataset.book));if(book)openBook(book)})}
function save(){localStorage.setItem(KEY,JSON.stringify(entries));render()}
$('entryForm').onsubmit=e=>{e.preventDefault();entries.unshift({id:Date.now(),type,title:$('title').value.trim(),category:$('category').value.trim(),date:$('date').value,description:$('description').value.trim(),status:$('status').value});save();e.target.reset()};render();
const dialog=document.createElement('div');dialog.id='bookDialog';dialog.className='book-dialog';dialog.setAttribute('aria-hidden','true');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('.book-close'))closeBook()});document.body.appendChild(dialog);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBook()});
