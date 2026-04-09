const generateDiv = document.querySelector(".generator");
const generateBtn = generateDiv.querySelector(".generate-form button");
const qrInput = generateDiv.querySelector(".generate-form input");
const qrImg = generateDiv.querySelector(".generator-img img");
const downloadBtn = generateDiv.querySelector(".generator-btn .btn-link");




let imgURL = "";

generateBtn.addEventListener("click", () => {
    let qrValue = qrInput.value;
    if (!qrValue.trim()) return;
generateBtn.innerText = "Generating QR Code...";

    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrValue}`;

    qrImg.src = imgURL;

    qrImg.addEventListener("load", () => {
        generateDiv.classList.add("active");
        generateBtn.innerText = "Generate QR Code";

    
    })

})


downloadBtn.addEventListener("click", () => {
    if (!imgURL) return;
    fetchImgURL(imgURL);
})

function fetchImgURL(url) {
    fetch(url).then(res => res.blob()).then(file => {
        let tempURL = URL.createObjectURL(file);
     let file_name = url.split("/").pop().split(".")[0];
     let extension = file.type.split("/")[1];
     download(tempFile, `${file_name}.${extension}`);
    })
    .catch(() => imgURL = '');

}


