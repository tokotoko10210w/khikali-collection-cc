const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
}));

let language = 'ka';
document.querySelectorAll('[data-en][data-ka]').forEach(el => { el.innerHTML = el.dataset.ka; });
const menu = [
  {cat:'ხინკალი',enCat:'Khinkali',items:[
    ['კლასიკური ხინკალი (ღორისა და საქონლის ხორცით)','Classic khinkali (pork & beef)','1 ცალი / 2 ₾','1 piece / GEL 2'],
    ['კლასიკური ხინკალი, შემწვარი, სპეციალური სოუსით','Classic khinkali, fried, with special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['ხინკალი საქონლის ხორცით და სპეციალური სოუსით','Khinkali with beef & special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['შემწვარი ხინკალი საქონლის ხორცით და სპეციალური სოუსით','Fried beef khinkali with special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['ხინკალი ბატკნის ხორცით და სპეციალური სოუსით','Khinkali with lamb & special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['შემწვარი ხინკალი ბატკნის ხორცით','Fried lamb khinkali','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['ხინკალი ყველით და სპეციალური სოუსით','Khinkali with cheese & special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['ხინკალი კარტოფილით და სპეციალური სოუსით','Khinkali with potatoes & special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['ხინკალი სოკოთი და სპეციალური სოუსით','Khinkali with mushrooms & special sauce','5 ცალი / 14 ₾','5 pieces / GEL 14'],
    ['ხინკალი კურდღლის ხორცით და სპეციალური სოუსით','Khinkali with rabbit meat & special sauce','5 ცალი / 19 ₾','5 pieces / GEL 19'],
    ['ხინკალი ქათმით, ნაღებისა და ნივრის სოუსით','Khinkali with chicken in cream-garlic sauce','5 ცალი / 19 ₾','5 pieces / GEL 19'],
    ['ხინკალი კრევეტებით, ტკბილ-ცხარე სოუსით','Khinkali with shrimps & sweet-spicy sauce','3 ცალი / 19 ₾','3 pieces / GEL 19'],
    ['ხინკალი ორაგულით და სოიოს სოუსით','Khinkali with salmon & soy sauce','3 ცალი / 19 ₾','3 pieces / GEL 19'],
    ['ტკბილი ხინკალი კენკრის ხილით','Sweet khinkali with berry fruits','3 ცალი / 19 ₾','3 pieces / GEL 19'],
    ['ტკბილი ხინკალი შოკოლადით','Sweet khinkali with chocolate','3 ცალი / 19 ₾','3 pieces / GEL 19']
  ]},
  {cat:'სალათები და ცივი კერძები',enCat:'Salads & cold starters',items:[
    ['პომიდვრისა და კიტრის სალათი','Tomato & cucumber salad','15 ₾','GEL 15'],
    ['პომიდვრისა და კიტრის სალათი ნიგვზით','Tomato & cucumber salad with walnuts','17 ₾','GEL 17'],
    ['ბადრიჯანი ნიგვზით','Eggplant with walnuts','17 ₾','GEL 17'],
    ['ქართული მწნილების ასორტი','Board of Georgian pickles','19 ₾','GEL 19'],
    ['ბერძნული სალათი','Greek salad','19 ₾','GEL 19'],
    ['ცეზარის სალათი ქათმით','Caesar salad with chicken','19 ₾','GEL 19'],
    ['ცეზარის სალათი ორაგულით','Caesar salad with salmon','29 ₾','GEL 29'],
    ['ცეზარის სალათი კრევეტებით','Caesar salad with shrimp','29 ₾','GEL 29'],
    ['ქართული ყველის დაფა','Georgian cheese plate','29 ₾','GEL 29'],
    ['ფხალისა და მჭადის ასორტი','Assorted pkhali & mchadi','29 ₾','GEL 29']
  ]},
  {cat:'ცომეული',enCat:'Bakery',items:[
    ['აჭარული ხაჭაპური','Adjarian khachapuri','ფასი ფოტოში არ იკითხება','Price not legible'],
    ['იმერული ხაჭაპური','Imeretian khachapuri','ფასი ფოტოში არ იკითხება','Price not legible'],
    ['მეგრული ხაჭაპური','Megrelian khachapuri','ფასი ფოტოში არ იკითხება','Price not legible'],
    ['სპეციალური ხაჭაპური','Special khachapuri','ფასი ფოტოში არ იკითხება','Price not legible'],
    ['კუბდარი','Kubdari','ფასი ფოტოში არ იკითხება','Price not legible'],
    ['ლობიანი','Lobiani','ფასი ფოტოში არ იკითხება','Price not legible'],
    ['პური','Bread','ფასი ფოტოში არ იკითხება','Price not legible']
  ]},
  {cat:'სოუსები და დანამატები',enCat:'Sauces & toppings',items:[
    ...['სპეციალური სოუსი|Special sauce','ტყემალი|Tkemali','საწებელი|Satsebeli','აჯიკა|Adjika','ნარშარაბი|Narsharab','ბარბექიუს სოუსი|Barbecue sauce','ტკბილ-ცხარე სოუსი|Sweet-spicy sauce','კეტჩუპი|Ketchup','მაიონეზი|Mayonnaise','არაჟანი|Sour cream','მდოგვი|Mustard','ქართული თაფლი|Georgian honey'].map(x=>{const a=x.split('|');return [a[0],a[1],'4 ₾','GEL 4']})
  ]},
  {cat:'უალკოჰოლო სასმელები',enCat:'Non-alcoholic drinks',items:[
    ['მინერალური წყალი','Mineral water','3 ₾','GEL 3'],['ბორჯომი','Borjomi','4 ₾','GEL 4'],['ლიმონათი','Lemonade','5 ₾','GEL 5'],['კოკა-კოლა / ფანტა / სპრაიტი','Coca-Cola / Fanta / Sprite','5 ₾','GEL 5'],['წვენი','Juice','5 ₾','GEL 5'],['ტონიკი','Tonic','7 ₾','GEL 7'],['რედ ბული','Red Bull','9 ₾','GEL 9'],['სახლის ლიმონათი — 1 ჭიქა','Homemade lemonade — one glass','9 ₾','GEL 9'],['სახლის ლიმონათი — 1 ლიტრი','Homemade lemonade — one litre','19 ₾','GEL 19'],['სახლის კომპოტი — 1 ჭიქა','Homemade compote — one glass','9 ₾','GEL 9'],['სახლის კომპოტი — 1 ლიტრი','Homemade compote — one litre','19 ₾','GEL 19']
  ]},
  {cat:'ყავა და ჩაი',enCat:'Coffee & tea',items:[
    ['ამერიკანო','Americano','7 ₾','GEL 7'],['ესპრესო','Espresso','7 ₾','GEL 7'],['თურქული ყავა','Turkish coffee','7 ₾','GEL 7'],['კაპუჩინო','Cappuccino','9 ₾','GEL 9'],['ლატე','Latte','9 ₾','GEL 9'],['ცივი ლატე','Cold latte','11 ₾','GEL 11'],['ცივი ყავა','Cold coffee','11 ₾','GEL 11'],['ცივი ყავა ნაყინით','Cold coffee with ice cream','15 ₾','GEL 15'],['შავი / მწვანე / ხილის ჩაი','Black / green / fruit tea','7 ₾','GEL 7'],['ცივი ჩაი','Cold tea','9 ₾','GEL 9']
  ]}
];
let activeCategory = 'all';
const filters = document.getElementById('menuFilters');
const cards = document.getElementById('menuCards');
const search = document.getElementById('menuSearch');
function renderMenu(){
  const q = search.value.trim().toLocaleLowerCase();
  filters.innerHTML = '';
  const allBtn = document.createElement('button'); allBtn.className = 'menu-filter'+(activeCategory==='all'?' active':''); allBtn.textContent = language==='ka'?'ყველა':'All'; allBtn.onclick=()=>{activeCategory='all';renderMenu()}; filters.append(allBtn);
  menu.forEach(c=>{const b=document.createElement('button');b.className='menu-filter'+(activeCategory===c.cat?' active':'');b.textContent=language==='ka'?c.cat:c.enCat;b.onclick=()=>{activeCategory=c.cat;renderMenu()};filters.append(b)});
  cards.innerHTML=''; let count=0;
  menu.filter(c=>activeCategory==='all'||c.cat===activeCategory).forEach(c=>{
    const matching=c.items.filter(it=>!q||it[language==='ka'?0:1].toLocaleLowerCase().includes(q));
    if(!matching.length)return;
    const heading=document.createElement('h3');heading.className='menu-category-title';heading.style.gridColumn='1/-1';heading.textContent=language==='ka'?c.cat:c.enCat;cards.append(heading);
    matching.forEach(it=>{count++;const el=document.createElement('article');el.className='menu-card';const info=document.createElement('div');const name=document.createElement('h3');name.textContent=it[language==='ka'?0:1];info.append(name);const price=document.createElement('span');price.className='menu-price';price.textContent=it[language==='ka'?2:3];el.append(info,price);cards.append(el)});
  });
  if(!count){const empty=document.createElement('p');empty.className='menu-empty';empty.textContent=language==='ka'?'ვერაფერი მოიძებნა.':'No items found.';cards.append(empty)}
  search.placeholder=language==='ka'?'მოძებნე კერძი...':'Search the menu...';
}
search.addEventListener('input',renderMenu);
renderMenu();
document.querySelector('.lang-switch').addEventListener('click', () => {
  language = language === 'en' ? 'ka' : 'en';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en][data-ka]').forEach(el => { el.innerHTML = el.dataset[language]; });
  document.querySelector('.lang-switch').innerHTML = language === 'en' ? 'ქარ <span>／</span> ENG' : 'ENG <span>／</span> ქარ';
  renderMenu();
});
document.getElementById('year').textContent = new Date().getFullYear();
