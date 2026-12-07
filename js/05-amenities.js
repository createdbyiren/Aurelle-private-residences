// Amenity doors, dialog and keyboard navigation
(()=>{const host=document.getElementById("aurelle-amenities");const root=host.attachShadow({mode:"open"});root.append(document.getElementById("aurelle-amenities-template").content.cloneNode(true));
const items = [
  {
    title: 'The gardens',
    head: 'The garden arrival.',
    desc: 'An exterior garden scene with sculpted planting, intimate seating and the quiet rhythm of a private oasis woven into daily living.',
    mood: 'Serene · botanical · golden hour',
    experience: 'Outdoor retreat',
    img: 'assets/media-40.png'
  },
  {
    title: 'The pool',
    head: 'Resort calm, privately held.',
    desc: 'A refined pool terrace designed for slow afternoons, soft evening light and a sense of understated exclusivity.',
    mood: 'Resort-like · luminous · relaxed',
    experience: 'Pool terrace',
    img: 'assets/media-41.png'
  },
  {
    title: 'The spa',
    head: 'Wellness, reimagined.',
    desc: 'A spa sanctuary with warm stone, arches and a quietly immersive atmosphere — crafted as a restorative escape within the residence.',
    mood: 'Restorative · warm stone · hushed',
    experience: 'Spa suite',
    img: 'assets/media-42.png'
  },
  {
    title: 'The lounge',
    head: 'A room for lingering.',
    desc: 'A luxurious social lounge with layered seating, rich textures and a polished residential-club feeling for residents and guests.',
    mood: 'Elegant · social · sunset-lit',
    experience: 'Residents\' lounge',
    img: 'assets/media-43.png'
  },
  {
    title: 'Private dining',
    head: 'Entertaining with grace.',
    desc: 'A richly detailed private dining room conceived for intimate dinners, hosted evenings and beautifully choreographed occasions.',
    mood: 'Formal · refined · ambient',
    experience: 'Private dining',
    img: 'assets/media-44.png'
  },
  {
    title: 'The library',
    head: 'A quieter world within.',
    desc: 'A library retreat with tailored shelves, enveloping comfort and a contemplative atmosphere designed for reading, meetings and stillness.',
    mood: 'Intimate · intellectual · composed',
    experience: 'Library salon',
    img: 'assets/media-45.png'
  }
];

const $ = id => root.getElementById(id);
let active = 0, origin = null, pending = null, oldOverflow = "";
const entries = items.map((x, i) => {
  let b = document.createElement('button');
  b.className = 'entry';
  b.innerHTML = '<span class="portal"><img alt="" src="'+x.img+'"><span class="leaf left"></span><span class="leaf right"></span></span><small>'+(String(i+1).padStart(2,'0'))+'</small><h2>'+x.title+'</h2><span class="hint">Open the door ↗</span>';
  b.onclick = () => {
    clearTimeout(pending);
    entries.forEach(e => e.classList.remove('open'));
    origin = b;
    b.classList.add('open');
    pending = setTimeout(() => open(i), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 850);
  };
  $('doors').append(b);
  return b;
});

function render(i){
  active = (i + items.length) % items.length;
  const x = items[active];
  $('image').src = x.img;
  $('image').alt = x.title;
  $('name').textContent = String(active+1).padStart(2,'0') + ' / ' + x.title;
  $('heading').textContent = x.head;
  $('desc').textContent = x.desc;
  $('mood').textContent = x.mood;
  $('experience').textContent = x.experience;
}

function open(i){
  render(i);
  $('modal').hidden = false;
  oldOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  $('close').focus();
}

function close(){
  $('modal').hidden = true;
  document.body.style.overflow = oldOverflow;
  entries.forEach(e => e.classList.remove('open'));
  origin?.focus();
}

$('close').onclick = close;
$('prev').onclick = () => render(active-1);
$('next').onclick = () => render(active+1);
$('modal').onclick = e => { if(e.target === $('modal')) close(); };
addEventListener('keydown', e => {
  if($('modal').hidden) return;
  if(e.key === 'Escape') close();
  if(e.key === 'ArrowLeft') render(active-1);
  if(e.key === 'ArrowRight') render(active+1);
  if(e.key === 'Tab'){
    let a = [$('prev'), $('next'), $('close')], i = a.indexOf(root.activeElement);
    e.preventDefault();
    a[(i + (e.shiftKey ? 2 : 1)) % 3].focus();
  }
});

})();
