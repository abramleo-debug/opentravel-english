const cards = [
  {c:"hotel", label:"ОТЕЛЬ", en:"I have a booking.", ru:"У меня есть бронирование.", hint:"На стойке регистрации"},
  {c:"hotel", label:"ОТЕЛЬ", en:"The booking is under my name.", ru:"Бронирование оформлено на моё имя.", hint:"Уточнить бронь"},
  {c:"hotel", label:"ОТЕЛЬ", en:"Can I see the room?", ru:"Можно посмотреть номер?", hint:"Перед заселением"},
  {c:"hotel", label:"ОТЕЛЬ", en:"Is breakfast included?", ru:"Завтрак включён?", hint:"Уточнить условия"},
  {c:"hotel", label:"ОТЕЛЬ", en:"Do you have Wi-Fi?", ru:"У вас есть Wi-Fi?", hint:"Спросить об удобствах"},
  {c:"hotel", label:"ОТЕЛЬ", en:"I need a room for two nights.", ru:"Мне нужен номер на две ночи.", hint:"Бронирование"},
  {c:"hotel", label:"ОТЕЛЬ", en:"What time is check-out?", ru:"Во сколько выезд?", hint:"Уточнить время"},
  {c:"shop", label:"МАГАЗИН", en:"How much is it?", ru:"Сколько это стоит?", hint:"Узнать цену"},
  {c:"shop", label:"МАГАЗИН", en:"Do you accept cards?", ru:"Вы принимаете карты?", hint:"Оплата"},
  {c:"shop", label:"МАГАЗИН", en:"Can I have a receipt, please?", ru:"Можно чек, пожалуйста?", hint:"После покупки"},
  {c:"shop", label:"МАГАЗИН", en:"I'm just looking, thank you.", ru:"Я просто смотрю, спасибо.", hint:"Ответ продавцу"},
  {c:"shop", label:"МАГАЗИН", en:"Where is the nearest supermarket?", ru:"Где ближайший супермаркет?", hint:"Спросить дорогу"},
  {c:"border", label:"ПАСПОРТНЫЙ КОНТРОЛЬ", en:"I'm here on holiday.", ru:"Я здесь на отдыхе.", hint:"Цель поездки"},
  {c:"border", label:"ПАСПОРТНЫЙ КОНТРОЛЬ", en:"I'm staying at a hotel.", ru:"Я остановлюсь в отеле.", hint:"Место проживания"},
  {c:"border", label:"ПАСПОРТНЫЙ КОНТРОЛЬ", en:"Here is my passport.", ru:"Вот мой паспорт.", hint:"Предъявить документ"},
  {c:"border", label:"ПАСПОРТНЫЙ КОНТРОЛЬ", en:"I have a return ticket.", ru:"У меня есть обратный билет.", hint:"Подтвердить обратную поездку"},
  {c:"border", label:"ПАСПОРТНЫЙ КОНТРОЛЬ", en:"I'm staying for five days.", ru:"Я остаюсь на пять дней.", hint:"Продолжительность поездки"}
];
const $ = id => document.getElementById(id);
let category="all", index=0, shown=false;
let review = JSON.parse(localStorage.getItem("ote-review") || "[]");
let known = JSON.parse(localStorage.getItem("ote-known") || "[]");
function save(){localStorage.setItem("ote-review",JSON.stringify(review));localStorage.setItem("ote-known",JSON.stringify(known))}
function speak(){
 const phrase=$("phrase").textContent;
 if(!phrase || !("speechSynthesis" in window))return;
 speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(phrase);
 utterance.lang="en-GB";
 utterance.rate=0.65;
 speechSynthesis.speak(utterance);
}
$("speakBtn").addEventListener("click",e=>{
 e.stopPropagation();
 speak();
});
function list(){return cards.map((x,i)=>({...x,i})).filter(x=>(category==="all"||x.c===category)&&(!$("difficultOnly").checked||review.includes(x.i)))}
function render(){
 const arr=list();
 if(!arr.length){$("phrase").textContent="Пока нет карточек для повторения";$("translation").classList.add("hidden");$("revealBtn").classList.add("hidden");$("hint").textContent="Отметьте трудные фразы кнопкой «Повторить»."; $("counter").textContent="0 карточек";return}
 index=(index+arr.length)%arr.length; const x=arr[index]; shown=false;
 $("categoryLabel").textContent=x.label;$("hint").textContent=x.hint;$("phrase").textContent=x.en;
 $("translation").textContent=x.ru;$("translation").classList.add("hidden");$("revealBtn").classList.remove("hidden");$("revealBtn").textContent="Показать перевод";
 $("counter").textContent=`Карточка ${index+1} из ${arr.length}`;$("progressText").textContent=`Выучено: ${known.length}`;
 $("progressBar").style.width=`${known.length/cards.length*100}%`;$("status").textContent="Вспомните перевод, затем проверьте себя.";
}
function reveal(){if(!list().length)return;shown=!shown;$("translation").classList.toggle("hidden",!shown);$("revealBtn").textContent=shown?"Скрыть перевод":"Показать перевод";$("status").textContent=shown?"Прочитайте фразу вслух.":"Попробуйте вспомнить перевод."}
$("revealBtn").addEventListener("click",e=>{e.stopPropagation();reveal()});$("flashcard").addEventListener("click",reveal);
$("nextBtn").onclick=()=>{index++;render()};$("prevBtn").onclick=()=>{index--;render()};
$("repeatBtn").onclick=()=>{const x=list()[index];if(!x)return;review=[...new Set([...review,x.i])];known=known.filter(i=>i!==x.i);save();$("status").textContent="Фраза добавлена в повторение.";render()};
$("knownBtn").onclick=()=>{const x=list()[index];if(!x)return;known=[...new Set([...known,x.i])];review=review.filter(i=>i!==x.i);save();$("status").textContent="Отлично! Фраза отмечена как знакомая.";render()};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");category=b.dataset.category;index=0;render()});
$("difficultOnly").onchange=()=>{index=0;render()};
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){index++;render()}if(e.key==="ArrowLeft"){index--;render()}if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();reveal()}});
render();
