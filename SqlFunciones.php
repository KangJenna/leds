<?php
$conn = mysqli_connect("127.0.0.1:3306", "root", "", "iot");
$operacion = "";
$msg = "";
$err = false;

header('Access-Control-Allow-Origin: *');

if($conn){
   
    if(!$conn){
        $msg = "Error: No se pudo conectar a MySQL.";
        $err = true;
      
    } else {
        $msg = "Conectado a la base de datos." ;
        $err = false;
    } 

    if(isset($_POST["operacion"])){
        $operacion = $_POST["operacion"];
    }

     if(isset($_GET["operacion"])){
        $operacion = $_GET["operacion"];
    }

    if($operacion == "leer"){
        //echo "se leera valores en la tabla leds";
        $msg = $msg .",  leyendo leds";
        $query = "SELECT * FROM leds";
        $stmt = $conn -> prepare ($query);
        $stmt -> execute();
        $stmt -> bind_result($v1, $v2, $v3, $v4);
        while ($stmt-> fetch() ){
            $led1 = $v1;
            $led2 = $v2;
            $led3 = $v3;
            $led4 = $v4;
        }
        echo json_encode(array("error" => $err,  "message" => $msg, 
        "led1" => $led1, "led2" => $led2, "led3" => $led3, "led4" => $led4));
    }

    if($operacion == "escribir"){
        //echo "se escribiran valores en la tabla leds";
        //UPDATE `leds` SET `Led1`= true;
        $msg = $msg .",  actualizando leds";
        $query = "UPDATE leds SET Led" . $_POST["led"] . " = " . $_POST["valor"];
        $stmt = $conn -> prepare ($query);
        $stmt -> execute();
        echo json_encode(array("error" => $err,  "message" => $msg,
        "result" => "Se actualizó el led" . $_POST["led"] . " con el valor " . $_POST["valor"]));
    }

}


mysqli_close($conn);
?>