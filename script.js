const items=document.querySelectorAll('.item')
const dots=document.querySelectorAll('.dot')
const number=document.querySelector('.number')
const next=document.querySelectorAll('#next')
const prev=document.querySelectorAll('#prev')

let index=0

function update(){
 items.forEach(i=>i.classList.remove('active'))
 dots.forEach(d=>d.classList.remove('active'))
 items[index].classList.add('active')
 dots[index].classList.add('active')
 number.textContent=`0${index+1}`
}

next.forEach(btn=>{
 btn.onclick=()=>{
  index=(index+1)%items.length
  update()
 }
})

prev.forEach(btn=>{
 btn.onclick=()=>{
  index=(index-1+items.length)%items.length
  update()
 }
})
