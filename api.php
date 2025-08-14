<?php
header("Content-Type: application/json");
$dataFile = "data.json";

if (!file_exists($dataFile)) {
    file_put_contents($dataFile, json_encode(["users"=>[], "records"=>[]]));
}
$data = json_decode(file_get_contents($dataFile), true);

$input = json_decode(file_get_contents("php://input"), true);
$action = $_GET['action'] ?? ($input['action'] ?? null);

switch($action) {
    case "register":
        $username = $input['username'];
        $password = password_hash($input['password'], PASSWORD_DEFAULT);
        $data["users"][$username] = $password;
        file_put_contents($dataFile, json_encode($data));
        echo json_encode(["success"=>true,"message"=>"Usuario registrado"]);
        break;

    case "login":
        $username = $input['username'];
        $password = $input['password'];
        if (isset($data["users"][$username]) && password_verify($password, $data["users"][$username])) {
            echo json_encode(["success"=>true, "isAdmin"=>($username==="admin")]);
        } else {
            echo json_encode(["success"=>false]);
        }
        break;

    case "saveRecord":
        $registro = $input['registro'];
        $data["records"][] = $registro;
        file_put_contents($dataFile, json_encode($data));
        echo json_encode(["success"=>true, "message"=>"Registro guardado"]);
        break;

    case "listUsers":
        echo json_encode(["users"=>array_keys($data["users"])]);
        break;

    case "listRecords":
        echo json_encode(["records"=>$data["records"]]);
        break;

    default:
        echo json_encode(["error"=>"Acción no válida"]);
}
