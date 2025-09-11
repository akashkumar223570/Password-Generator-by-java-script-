let qrcontainer = document.getElementById("qrcontainer");
let qrText = document.getElementById("qrText");
let genBtn = document.getElementById("genBtn");
let DownloadBtn = document.getElementById('DownloadBtn');
let qrimage;

GenerateQR = (qrText) => {
    qrcontainer.innerHTML = '';
    return new QRCode(qrcontainer, {
        text: qrText,
        width: 120,
        height: 120,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

DownloadQR = () => {
    qrimage = document.querySelector('#qrcontainer img');

    let imgSRC = qrimage.getAttribute('src');
    console.log(imgSRC);
    DownloadBtn.setAttribute('href', imgSRC);
}

genBtn.addEventListener('click', (e) => {
    let text = qrText.value
    if (text.length > 0) {
        qrcode = GenerateQR(text);
        DownloadBtn.classList.add('download-active');
    }

})
DownloadBtn.addEventListener('click', DownloadQR);