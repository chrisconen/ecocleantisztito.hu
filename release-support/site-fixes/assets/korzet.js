const buttons=document.querySelectorAll('[data-answer]'),answer=document.getElementById('answer');
for(const button of buttons)button.addEventListener('click',()=>{
 for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
 answer.textContent=button.dataset.answer;
});