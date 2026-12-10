import cerrarGaleria from "./cerrarGaleria";
import slideClick from "./slideClick";
import { cargarAnteriorSiguiente } from "./cargarImagen";
import carousel from "./carousel";

galeria.addEventListener('click', (e) => {
    const boton = e.target.closest('button');

    // CERRAR GALERIA
    if(boton?.dataset?.accion === 'cerrar-galeria') {
        cerrarGaleria();
    }

    //CARROUSEL SLIDE CLICK
    if(e.target.dataset.id){
        slideClick(e);
    }

    //SIGUIENTE IMAGEN
    if(boton?.dataset?.accion === 'siguiente-imagen'){
        cargarAnteriorSiguiente('siguiente');
    }

    //ANTERIOR IMAGEN
    if(boton?.dataset?.accion === 'anterior-imagen'){
        cargarAnteriorSiguiente('anterior');
    }

    //Carousel Adelante
    if(boton?.dataset?.accion === 'siguiente-slide'){
        carousel('adelante');
    }

    //Carousel Atras
    if(boton?.dataset?.accion === 'anterior-slide'){
        carousel('atras');
    }
});
