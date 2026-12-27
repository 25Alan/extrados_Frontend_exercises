const sectionList = document.querySelector('.containerList');
const ulBox = document.querySelector('#boxList');
const ls = localStorage;
const inputSearch = document.querySelector('#searchI');

add();

const listas = document.querySelectorAll('.li');

function add(){
  let data = JSON.parse(ls.getItem('data')) || [];
  
  data.map(x => {
    const li = document.createElement('li');
    li.textContent = `${x.name} - ${x.surname} - ${x.textArea} - ${x.turn}`;
    ulBox.appendChild(li);
    li.classList.add('li');
  })
}

inputSearch.addEventListener('input', () => {
  const searchText = inputSearch.value.trim().toLowerCase();
  for (let i = 0; i < listas.length; i++) {
    const conditions = listas[i].textContent.toLowerCase().includes(searchText);
    listas[i].classList.toggle("invisible", !conditions);
  } 
})

ulBox.addEventListener('dblclick', (event) => {
  if (event.target !== ulBox) event.target.remove();
});