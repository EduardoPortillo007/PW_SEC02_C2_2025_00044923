document.addEventListener('DOMContentLoaded', () => {
    const boton = document.querySelector('.funcion');
    const contenedor = document.querySelector('.contenedor');

    boton.addEventListener('click', () => {

        if (contenedor.style.flexDirection === 'column') {
            contenedor.style.flexDirection = 'row';

        }else{
            contenedor.style.flexDirection = 'column';

        }
    } );

});

document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('cambiar');

    boton.addEventListener('click', () => {
        document.title = "“HTML & CSS: Curso práctico avanzado";
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('colores');
    const paises = document.querySelectorAll('.teequiste');
    const info = document.querySelectorAll('p');

    boton.addEventListener('click', () => {
        paises.forEach(p => p.style.color = 'blue');
        info.forEach(p => p.style.color = 'green');
    });
});

document.getElementById('foto').addEventListener('click', () => {
    const contenedor = document.getElementById('espacioImagen');

    const img = document.createElement('img');
    img.src = 'meme.jpg';
    img.alt = 'Error';
    img.width = 90; 
    img.height = 90;

    contenedor.innerHTML = '';
    contenedor.appendChild(img);
});