let btn=document.querySelector(".submit")

btn.addEventListener("click",(e)=>[
  e.preventDefault(),
  confirm("Are you Sure")
])
