let home=document.getElementById('homeBtn')
home.onclick=()=>window.scrollTo({top:0,behavior:'smooth'})

function booking(){alert('預約成功')}
function closePopup(){popup.style.display='none'}

function postQuestion(){
let q=questionInput.value
if(!q)return
wall.innerHTML=`<div class='card'>匿名：${q}<br><br><b>心理師：</b>謝謝你願意說出來。</div>`+wall.innerHTML
questionInput.value=''
}

const observer=new IntersectionObserver(e=>{
e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('show')})
})
document.querySelectorAll('.fade').forEach(x=>observer.observe(x))

let drag=document.getElementById('dragMenu')
drag.onmousedown=function(e){
document.onmousemove=function(a){
drag.style.left=a.pageX+'px'
drag.style.top=a.pageY+'px'
}
document.onmouseup=function(){document.onmousemove=null}
}