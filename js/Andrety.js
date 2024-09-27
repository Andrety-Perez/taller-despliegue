const urlapi = 'http://127.0.0.1:5500/portafolio/json/Andrety.json'

async function fetchData(){
  try {
    const response = await fetch(urlapi);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error: ", error);
  }
}

async function showData() {
    const data = await fetchData();

    const homeContent = document.querySelector('.home-content');
    const homeImg = document.querySelector('.home-img');

    const h1 = document.createElement('h1');
    h1.innerHTML = data.titulo;
    homeContent.appendChild(h1);

    const h3 = document.createElement('h3');
    h3.className = "text-animation";
    h3.innerHTML = data.subtitulo;
    homeContent.appendChild(h3);

    const p = document.createElement('p');
    p.innerHTML = data.descripcion;
    homeContent.appendChild(p);

    const socialDiv = document.createElement('div');
    socialDiv.className = 'social-icons';
    
    data.socialIcons.forEach(icon => {
        const a = document.createElement('a');
        a.href = icon.url;
        const i = document.createElement('i');
        i.className = icon.clase;
        a.appendChild(i);
        socialDiv.appendChild(a);
    });
    homeContent.appendChild(socialDiv);
    
    const btnDiv = document.createElement('div');
    btnDiv.className = 'buttons';

    data.buttons.forEach(btn => {
        const a = document.createElement('a');
        a.href = btn.url;
        a.className = btn.clase;
        a.innerHTML = btn.texto;

        btnDiv.appendChild(a);
    });
    homeContent.appendChild(btnDiv);

    const img = document.createElement('img');
    img.src = data.imagen.url;
    img.alta = data.imagen.alt;
    homeImg.appendChild(img);
}
window.onload = async () =>{
    await showData();
}