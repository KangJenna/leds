$(document).ready(function() {
    console.log("JQuery funcionando");
    $valor = 0;

    //Consultar labase dedatos
    $.ajax({
                type: "POST",
                url: "http://127.0.0.1/iot/SqlFunciones.php",
                data: {"operacion" : "leer"},
                dataType: "json",
                success: function(response) {
                    console.log(response);
                    if(response.led1 == 0){
                        $('#boton1').removeClass("btn-success");
                        $('#boton1').addClass("btn-secondary");
                        $('#boton1').text("Led1 - On");

                    } else{
                         $('#boton1').removeClass("btn-secondary");
                        $('#boton1').addClass("btn-success");
                        $('#boton1').text("Led1 - Off");

                    }
                    if(response.led2 == 0){
                        $('#boton2').removeClass("btn-success");
                        $('#boton2').addClass("btn-secondary");
                        $('#boton2').text("Led2 - On");


                    } else{
                         $('#boton2').removeClass("btn-secondary");
                        $('#boton2').addClass("btn-success");
                        $('#boton2').text("Led2 - Off");

                    }
                    if(response.led3 == 0){
                        $('#boton3').removeClass("btn-success");
                        $('#boton3').addClass("btn-secondary");
                        $('#boton3').text("Led3 - On");                       

                    } else{
                         $('#boton3').removeClass("btn-secondary");
                        $('#boton3').addClass("btn-success");
                        $('#boton3').text("Led3 - Off");
                    }
                    if(response.led4 == 0){
                        $('#boton4').removeClass("btn-success");
                        $('#boton4').addClass("btn-secondary");
                        $('#boton4').text("Led4 - On");

                    } else{
                        $('#boton4').removeClass("btn-secondary");
                        $('#boton4').addClass("btn-success");
                        $('#boton4').text("Led4 - Off");
                    }
                }
    });

    $('#boton1').click(function() {
        console.log("Botón 1 clickeado");
        if($('#boton1').attr("class") == "btn d-block my-2 btn-secondary"){
            $valor = 1;
        }else{
            $valor = 0;
        }
        $.ajax({
                type: "POST",
                url: "http://127.0.0.1/iot/SqlFunciones.php",
                data: {"operacion" : "escribir",  "led" : 1, "valor" : $valor},
                dataType: "json",
                success: function(response) {
                    console.log(response);
                     if($valor == 0){
                        $('#boton1').removeClass("btn-success");
                        $('#boton1').addClass("btn-secondary");
                        $('#boton1').text("Led1 - On");

                    } else{
                         $('#boton1').removeClass("btn-secondary");
                        $('#boton1').addClass("btn-success");
                        $('#boton1').text("Led1 - Off");

                    }
                }
        });
    });

    $('#boton2').click(function() {
        console.log("Botón 2 clickeado");
        if($('#boton2').attr("class") == "btn d-block my-2 btn-secondary"){
            $valor = 1;
        }else{
            $valor = 0;
        }
        $.ajax({
                type: "POST",
                url: "http://127.0.0.1/iot/SqlFunciones.php",
                data: {"operacion" : "escribir",  "led" : 2, "valor" : $valor},
                dataType: "json",
                success: function(response) {
                    console.log(response);
                     if($valor == 0){
                        $('#boton2').removeClass("btn-success");
                        $('#boton2').addClass("btn-secondary");
                        $('#boton2').text("Led2 - On");

                    } else{
                         $('#boton2').removeClass("btn-secondary");
                        $('#boton2').addClass("btn-success");
                        $('#boton2').text("Led2 - Off");

                    }
                }
        });
    });

    $('#boton3').click(function() {
        console.log("Botón 3 clickeado");
        if($('#boton3').attr("class") == "btn d-block my-2 btn-secondary"){
            $valor = 1;
        }else{
            $valor = 0;
        }
        $.ajax({
                type: "POST",
                url: "http://127.0.0.1/iot/SqlFunciones.php",
                data: {"operacion" : "escribir",  "led" : 3, "valor" : $valor},
                dataType: "json",
                success: function(response) {
                    console.log(response);
                     if($valor == 0){
                        $('#boton3').removeClass("btn-success");
                        $('#boton3').addClass("btn-secondary");
                        $('#boton3').text("Led3 - On");

                    } else{
                         $('#boton3').removeClass("btn-secondary");
                        $('#boton3').addClass("btn-success");
                        $('#boton3').text("Led3 - Off");

                    }
                }
        });
    });

    $('#boton4').click(function() {
        console.log("Botón 4 clickeado");
        if($('#boton4').attr("class") == "btn d-block my-2 btn-secondary"){
            $valor = 1;
        }else{
            $valor = 0;
        }
        $.ajax({
                type: "POST",
                url: "http://127.0.0.1/iot/SqlFunciones.php",
                data: {"operacion" : "escribir",  "led" : 4, "valor" : $valor},
                dataType: "json",
                success: function(response) {
                    console.log(response);
                     if($valor == 0){
                        $('#boton4').removeClass("btn-success");
                        $('#boton4').addClass("btn-secondary");
                        $('#boton4').text("Led4 - On");

                    } else{
                         $('#boton4').removeClass("btn-secondary");
                        $('#boton4').addClass("btn-success");
                        $('#boton4').text("Led4 - Off");

                    }
                }
        });
    });



});