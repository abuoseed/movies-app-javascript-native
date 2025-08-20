// let landingPage = document.querySelector(".home");

// let imageArray = ["home1.jpg" , "home2.jpg" , "home3.jpg"];

// landingPage.style.backgroundImage = 'url("img/home1.jpg)';


// let randomNumber = Math.floor(Math.random() * imageArray.length );


// let randomOption = true;


// function randomizeImgs(){
//   if( randomOption === true){
//     setInterval(() => {

//       let randomNumber = Math.floor(Math.random() * imageArray.length );
    
//       landingPage.style.backgroundImage = 'url("img/'+  imageArray[randomNumber] +'")';
    
//     }, 4000);
    
//   }
// }
// randomizeImgs();

let header = document.querySelector("header");
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");
let shadow=document.querySelector('.color')
let links=document.querySelectorAll('.link')
 
let par=document.getElementsByTagName('h3')
let description=Array.from(par)
description.map((item)=>item.className='text-red-500 mt-3 mb-2  font-medium text-[0.9rem]')


let container_img=document.querySelectorAll('.box')
let container= Array.from(container_img)
container.map((item) => 
  item.className='w-full h-[82%]'
)



let img=document.getElementsByTagName('img')
let arrey= Array.from(img)
arrey.map((item) => 
  item.className='w-full h-full object-cover hover:-translate-y-2'
)

menuIcon.onclick = () => {
  // navbar.classList.toggle("active");
}
window.onscroll = () => {
  // navbar.classList.remove("active");
}
window.addEventListener('scroll', () => {
  if(window.scrollY > 0){
    header.classList.add("bg-[var(--bg-color)]")
     header.classList.remove('bg-transparent')
    shadow.classList.add('text-[var(--text-color)]')
  }else{
      header.classList.add('bg-transparent')
      shadow.classList.remove('text-[var(--text-color)]')
      let link=Array.from(links)
      link.map((item)=>
      item.classList.add('text-[var(--main-color)]')
      )
  }
});

