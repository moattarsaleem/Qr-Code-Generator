const scannerDiv = document.querySelector(".scanner");
const camera = scannerDiv.querySelector("h1 .fa-camera");
const stopCam = scannerDiv.querySelector("h1 .fa-circle-stop");
const form = scannerDiv.querySelector(".scanner-form");
const fileInput = form.querySelector("input");
const p = form.querySelector("p");
const img = form.querySelector("img");
const video = form.querySelector("video");
const content = form.querySelector(".content");

const textarea = scannerDiv.querySelector(".scanner-details textarea");

const copyBtn = scannerDiv.querySelector(".scanner-details .copy");
const closeBtn = scannerDiv.querySelector(".scanner-details .close");


form.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", (e) => {
    let file = e.target.files[0];
    if (!file) return;
    fetchRequest(file);
});

function fetchRequest(file) {
    let formData = new FormData();
    formData.append("file", file);

    p.innerHTML = "Scanning QR Code...";

    fetch("https://api.qrserver.com/v1/read-qr-code/", {
        method: "POST",
        body: formData
    })
        .then(res => res.json())
        .then(result => {
            let text = result[0].symbol[0].data;

            if (!text) {
                p.innerHTML = "Couldn't scan QR Code";
                return;
            }

            scannerDiv.classList.add("active");
            form.classList.add("active-img");

            img.src = URL.createObjectURL(file);


            textarea.value = text;
        })
        .catch(() => {
            p.innerHTML = "Scanning QR Code";
        });
}


let scanner;
camera.addEventListener("click", () => {
    camera.style.display = "none";
    p.innerHTML = "Scanning QR Code...";
    scanner = new Instascan.Scanner({ video: video });
    Instascan.Camera.getCameras().then(cameras => {
        if (cameras.length > 0) {
            scanner.start(cameras[0]).then(() => {
                form.classList.add("active-video");

                stopCam.style.display = "inline-block";


            })

        } else {
            console.log("No Cameras Found ");

        }
    })



        .catch(err => console.error(err))
        scanner.addEventListener("Scan" , c => {
            scannerDiv.classList.add("active");
            textarea.innerHTML= c;
        })
})


copyBtn.addEventListener("click", () => {
    let text = textarea.value;
    navigator.clipboard.writeText(text);
});


closeBtn.addEventListener("click", () => {
    scannerDiv.classList.remove("active");
    form.classList.remove("active-img");
    textarea.value = "";
    p.innerHTML = "Upload QR Code to Scan";
});


closeBtn.addEventListener("click", () => stopScan());


function stopScan() {
    p.innerHTML = "Upload QR code to scan ";
    scannerDiv.classList.remove("active");
    form.classList.remove("active-img");

}

