fetch('https://dummyjson.com/products')
  .then(res => res.json())
  .then(data => {
    const c = document.getElementById('lista-produtos');
    if(c){
        data.products.forEach(p => {
        const pr = (p.price * 5).toFixed(2);
        const html = `
        <div class="col-md-4 col-lg-3 mb-3">
            <div class="card h-100 shadow-sm">
                <img src="${p.thumbnail}" class="card-img-top" style="height:200px;object-fit:contain;padding:10px;cursor:pointer" onclick="location.href='detalhe.html?id=${p.id}'">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title text-truncate">${p.title}</h5>
                    <div class="mb-3">
                        <small class="text-muted">⭐ ${p.rating}</small><br>
                        <strong>R$ ${pr}</strong><br>
                        <span class="text-success small"><strong>${p.discountPercentage}% OFF</strong></span>
                    </div>
                    <a href="detalhe.html?id=${p.id}" class="btn btn-secondary w-100 mt-auto">Ver Detalhes</a>
                </div>
            </div>
        </div>`;
        c.innerHTML += html;
        });
    }
  });

function getLoc() {
    const txt = document.getElementById("txt-localizacao");
    const res = document.getElementById("resultado-frete");

    if (!navigator.geolocation) {
        alert("Sem suporte geo");
        return;
    }

    txt.innerText = "Buscando...";

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude.toFixed(4);
            const lon = pos.coords.longitude.toFixed(4);
            txt.innerText = `Lat: ${lat}, Lon: ${lon}`;

            const valor = (Math.random() * 20 + 10).toFixed(2);
            res.classList.remove("d-none");
            res.innerHTML = `Frete: R$ ${valor} (5 dias)`;
        },
        (e) => {
            txt.innerText = "Negado.";
            alert("Permita a localização.");
        }
    );
}

async function startCam() {
    const v = document.getElementById("video-camera");
    const b1 = document.getElementById("btn-iniciar-cam");
    const b2 = document.getElementById("btn-tirar-foto");

    try {
        const s = await navigator.mediaDevices.getUserMedia({ video: true });
        v.srcObject = s;
        v.style.display = "block";
        b1.classList.add("d-none");
        b2.classList.remove("d-none");
    } catch (e) {
        alert("Erro camera.");
    }
}

function snap() {
    const v = document.getElementById("video-camera");
    const can = document.getElementById("canvas-foto");
    const msg = document.getElementById("msg-face-ok");
    const b2 = document.getElementById("btn-tirar-foto");

    can.width = v.videoWidth;
    can.height = v.videoHeight;
    can.getContext("2d").drawImage(v, 0, 0);

    v.style.display = "none";
    can.style.display = "block";
    b2.classList.add("d-none");
    msg.classList.remove("d-none");

    v.srcObject.getTracks().forEach(t => t.stop());
}