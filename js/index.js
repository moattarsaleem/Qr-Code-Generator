const generatorBtn = document.querySelector(".nav-gene");
const scannerBtn = document.querySelector(".nav-scan");


generatorBtn.addEventListener('click', () => {
    generatorBtn.classList.add("active");
    scannerBtn.classList.remove("active");


  
    document.querySelector(".scanner").style.display = "none";
      document.querySelector(".generator").style.display = "block";
});
scannerBtn.addEventListener('click', () => {
    scannerBtn.classList.add("active");
    generatorBtn.classList.remove("active");

   document.querySelector(".scanner").style.display = "block";
    document.querySelector(".generator").style.display = "none";
 
});
