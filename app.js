const starterStories = [
  {id:'s1',title:'What We Wore on Sunday',category:'Photoshoot',author:'Amos Lado',date:'17 Aug 2026',location:'Hai Cinema',image:'assets/images/sunday-friends.png',description:'We met four friends after church and asked if we could make their portraits.'},
  {id:'s2',title:'Soundcheck at 5:40',category:'Video',author:'ODM Film Desk',date:'12 Aug 2026',location:'Juba',image:'assets/images/soundcheck-juba.png',description:'Four minutes backstage with the band before the doors opened.',video:'https://www.youtube.com/'},
  {id:'s3',title:'“I Started With One Sewing Machine”',category:'Interview',author:'Rita Modi',date:'06 Aug 2026',location:'Konyo Konyo',image:'assets/images/tailor-interview.png',description:'Designer Aluel talks about difficult customers, good fabric and her first paid order.'},
  {id:'s4',title:'Friday, From the Back Row',category:'Entertainment',author:'Peter Lado',date:'02 Aug 2026',location:'Juba Town',image:'assets/images/friday-show.png',description:'No red carpet—just the faces, clothes and small moments we noticed at the show.'},
  {id:'s5',title:'The Blue Shirt',category:'Photoshoot',author:'Nyamal Studio',date:'29 Jul 2026',location:'Munuki',image:'assets/images/blue-shirt.png',description:'One shirt, late afternoon light and an unfinished wall beside the studio.'}
];
const saved = JSON.parse(localStorage.getItem('odm-stories') || '[]');
let stories = [...saved, ...starterStories];
let currentFilter = 'All';
const grid = document.querySelector('#storyGrid');
const filters = document.querySelector('#filters');
const empty = document.querySelector('#emptyState');

function renderFilters(){
  const categories=['All','Photoshoot','Video','Interview','Entertainment'];
  filters.innerHTML=categories.map(c=>`<button class="filter ${c===currentFilter?'active':''}" data-filter="${c}">${c}</button>`).join('');
}
function renderStories(){
  const visible=currentFilter==='All'?stories:stories.filter(s=>s.category===currentFilter);
  grid.innerHTML=visible.map(s=>`<article class="story-card">
    <div class="card-image"><img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy"><span class="card-type">${escapeHtml(s.category)}</span>${s.category==='Video'?'<span class="play">▶</span>':''}</div>
    <div class="card-copy"><small>${escapeHtml(s.date || 'New')} · ${escapeHtml(s.location || s.category)}</small>${s.custom?`<button class="delete-button" data-delete="${s.id}">Remove</button>`:''}<h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p><span class="byline">By ${escapeHtml(s.author)}</span></div>
  </article>`).join('');
  empty.hidden=visible.length>0;
}
function escapeHtml(value=''){const node=document.createElement('div');node.textContent=value;return node.innerHTML}
function update(){renderFilters();renderStories()}

filters.addEventListener('click',e=>{if(!e.target.dataset.filter)return;currentFilter=e.target.dataset.filter;update()});
grid.addEventListener('click',e=>{const id=e.target.dataset.delete;if(!id)return;stories=stories.filter(s=>s.id!==id);localStorage.setItem('odm-stories',JSON.stringify(stories.filter(s=>s.custom)));update()});
document.querySelectorAll('[data-category-link]').forEach(link=>link.addEventListener('click',()=>{currentFilter=link.dataset.categoryLink;update()}));

const manager=document.querySelector('#contentManager');
document.querySelector('#openManager').addEventListener('click',()=>manager.showModal());
document.querySelector('#closeManager').addEventListener('click',()=>manager.close());
manager.addEventListener('click',e=>{if(e.target===manager)manager.close()});
document.querySelector('#contentForm').addEventListener('submit',e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target));
  const story={...data,id:`story-${Date.now()}`,custom:true};
  stories.unshift(story);localStorage.setItem('odm-stories',JSON.stringify(stories.filter(s=>s.custom)));
  currentFilter='All';update();e.target.reset();manager.close();document.querySelector('#stories').scrollIntoView({behavior:'smooth'});
});
update();
