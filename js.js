document.addEventListener('DOMContentLoaded', function(){

        
          
        const divContenedor = document.querySelector('.bHtml');         
        function crearGrilla(tamano){
            const tamCuadrado = 960 / tamano;  
            let porcentaje =  10;
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            
            divContenedor.textContent = "";  
            for (let i = 0; i < tamano * tamano; i++){     
                let factor = 1 - porcentaje / 100;
                const color = `rgb(${r * factor}, ${g * factor}, ${b * factor})`;
                if (porcentaje < 100)    {
                    porcentaje += 10;
                }else{
                    porcentaje = 10;
                }         
                       
                const nuevoDiv = document.createElement('div');
                nuevoDiv.setAttribute("style", `border:1px solid gray; height:${tamCuadrado}px; width:${tamCuadrado}px; box-sizing:border-box`);

                nuevoDiv.addEventListener('mouseover', ()=>{                    
                    nuevoDiv.style.backgroundColor = color;
                });

                divContenedor.appendChild(nuevoDiv);                                                  
            }
        }
            crearGrilla(16);
        
            const boton1 = document.querySelector('.eHtml button:first-child');
        function botonesOpciones(){
            let seleccion = "";
            boton1.addEventListener('click', function(){

                seleccion = parseInt(prompt('Ingrese Numero de Cuadricula'));
                if (!Number.isInteger(seleccion)){
                    alert("Debe ser un numero positivo");
                    return;
                }
                if (seleccion <= 0 || seleccion > 100){
                    alert("Debe ser positivo y menor que 100");
                    return;
                }            
                crearGrilla(seleccion);
            }); 
            
            const botonBorrar = document.querySelector('.eHtml button:nth-child(2)');
            botonBorrar.addEventListener('click', function(){
                if (seleccion === "") {
                    crearGrilla(16);
                    return;
                }
                crearGrilla(seleccion);                
            })
        }
        botonesOpciones();
});