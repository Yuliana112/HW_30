'use strict';

//  DOM - document object model -------------

// Node - вузол ----------
// Кожен вузол дерева є об’єктом.
// student object model -------------------

// HTML - найвищий вузол-----------------

// window.alert(`Hello DOM!!!`);
console.log(window.innerWidth);

// ------- Варіанти отримання доступу до елементів ------------
        //  NodeList
// document.querySelector
// document.querySelectorAll


     //HTML Collection       
// document.getElementById     
// document.getElementsByClassName 
// document.getElementsByTagName


const htmlNode_2 = document.getElementsByTagName('html');
// console.log(htmlNode_2);

function changeAttrLanguage() {
    const htmlNode = document.documentElement;
          htmlNode.setAttribute('lang', 'ukr');
}

const btnChangeLang = document.querySelector('#btn_lang');
// console.log(btnChangeLang);

// const textBlocks = document.querySelectorAll('.text');
// const textBlocks2 = document.getElementsByClassName('text');
// console.log(textBlocks);
// console.log(textBlocks2);

// ------------------------------

const blockBtns = document.getElementById('btns-action');
const btns = document.getElementsByClassName('btn_action');
const btns_2 = document.querySelectorAll('.btn_action');

// console.log(btns);
// console.log(btns_2);

const newBtnActionDelete = document.createElement('a');
newBtnActionDelete.textContent = 'Delete';
newBtnActionDelete.classList.add('btn_action');

blockBtns.appendChild(newBtnActionDelete);

// console.log(btns.length);
// console.log(btns_2.length);

// -------------------------------

const btnsCurrencys = document.getElementsByTagName('a');
let btnsCurrencyArray = [];

// console.log(btnsCurrencys);

for(let dataLink of btnsCurrencys) {
    if(dataLink.dataset.currency) {
        btnsCurrencyArray.push(dataLink);
    }
}

// getAttribute('data-currency')

// console.log(btnsCurrencyArray);

// ----------- Вивести на екран курси валют --------------------


let btnsCurrency = document.querySelectorAll('a[data-currency]');
let blockCurrency = document.querySelector('#btns-currency');
let inputUAH = document.querySelector('#uah');
let resultBlock = document.querySelector('#result');

btnsCurrency.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        let courseCurrency = parseFloat(item.getAttribute('data-currency'));
        let nameCurrency = item.getAttribute('data-title');

        let amountUAH = parseFloat(inputUAH.value);

        if (!isNaN(amountUAH) && amountUAH > 0) {
            let converted = (amountUAH / courseCurrency).toFixed(2);
            resultBlock.innerHTML = `<p>${amountUAH} грн = ${converted} ${nameCurrency}</p>`;
        } else {
            alert("Введіть суму у гривнях!");
        }
    })
})


////............play list

var playList = [
{
 author: "LED ZEPPELIN",
        song: "STAIRWAY TO HEAVEN"
},
{
 author: "QUEEN",
    song: "BOHEMIAN RHAPSODY",
 
},
{
 author: "LYNYRD SKYNYRD",
 song:"FREE BIRD"
},
{
 author: "DEEP PURPLE",
 song:"SMOKE ON THE WATER"
},
{
 author: "JIMI HENDRIX",
 song:"ALL ALONG THE WATCHTOWER"
},
{
 author: "AC/DC",
 song:"BACK IN BLACK"
},
{
 author: "QUEEN",
 song:"WE WILL ROCK YOU"
},
{
 author: "METALLICA",
 song:"ENTER SANDMAN"
}
];

var list = document.getElementById("songsList");
var currentAudio = null; // щоб зупиняти попередній трек

playList.forEach(function(track) {
  var li = document.createElement("li");

  // Текст: Автор - Назва
  var text = document.createElement("span");
  text.textContent = track.author + " — " + track.song;

  // Створюємо аудіо для треку
  var audio = document.createElement("audio");
  audio.src = track.url;

  // Кнопка Play
  var playBtn = document.createElement("button");
  playBtn.textContent = "▶ Play";
  playBtn.className = "play";
  playBtn.onclick = function() {
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    audio.play();
    currentAudio = audio;
  };

  // Кнопка Stop
  var stopBtn = document.createElement("button");
  stopBtn.textContent = "⏹ Stop";
  stopBtn.className = "stop";
  stopBtn.onclick = function() {
    audio.pause();
    audio.currentTime = 0;
  };

  // Чекбокс Like
  var likeLabel = document.createElement("label");
  var likeCheckbox = document.createElement("input");
  likeCheckbox.type = "checkbox";
  likeLabel.appendChild(likeCheckbox);
  likeLabel.appendChild(document.createTextNode(" ❤️ "));

  // Додаємо все в <li>
  li.appendChild(text);
  li.appendChild(playBtn);
  li.appendChild(stopBtn);
  li.appendChild(likeLabel);

  list.appendChild(li);
});