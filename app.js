let successBtn = document.querySelector('.success_btn');
let layout = document.querySelector('.layout');
let closeBtn = document.querySelector('.close_btn');

successBtn.addEventListener('click', function(){
    layout.classList.add('Active');
});
closeBtn.addEventListener('click', function(){
    layout.classList.remove('Active');
});
