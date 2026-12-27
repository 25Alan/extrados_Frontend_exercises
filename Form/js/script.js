const form = document.querySelector("form");
const button = document.querySelector("button");
const buttonSun = document.querySelector("input[name = 'check']");

const inputName = document.querySelector("#inputName");
const inputSurname = document.querySelector("#inputSurname");

const labelName = document.querySelector("#labelName");
const labelSurname = document.querySelector("#labelSurname");


buttonSun.addEventListener("click", (event) => {
  if (event.target.checked) {
    document.querySelector("body").classList.add("bodyW");
    form.classList.add("boxFormShadow");
  } else {
    document.querySelector("body").classList.remove("bodyW");
    form.classList.remove("boxFormShadow");
  }
});

inputName.addEventListener("change", () => {
  const checkName = inputName.value.length > 0;

  labelName.classList.toggle("validInput", checkName);
  labelName.classList.toggle("invalidInput", !checkName);
});

inputSurname.addEventListener("change", () => {
  const checkSurname = inputSurname.value.length > 0;

  labelSurname.classList.toggle("validInput", checkSurname);
  labelSurname.classList.toggle("invalidInput", !checkSurname);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  button.style.backgroundColor = '#000000'; 
  button.textContent = 'Enviado';

  let dataForm = {};
  let data = JSON.parse(localStorage.getItem('data')) || [];

  dataForm = {
    'name' : inputName.value,
    'surname' : inputSurname.value,
    'textArea' :document.querySelector('#textAreaInput').value,
    'turn' : document.querySelector('#selectInput').value}

    data.push(dataForm);

    let dataS = JSON.stringify(data);
    localStorage.setItem('data', dataS);
  });