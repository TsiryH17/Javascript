<?php session_start(); 


    

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Page</title>
<link rel="stylesheet" href="login.css">
</head>

<body>

    <?php include 'connection.php'; ?>
    <div class="formulaire">
    <form action="" method="post">
    <div class="elements">
    <input type="text" name="Pseudo" placeholder="Veuillez entrer votre pseudo" required>
    <input type="Password" name="Password" id="Password" placeholder="Veuillez entrer votre mot de passe" required>
    <label><input type="checkbox" id="togglePassword"> Afficher le mot de passe</label>
    <script>
        document.getElementById('togglePassword').addEventListener('change', function () {
        const passwordField = document.getElementById('Password');
        passwordField.type = this.checked ? 'text' : 'password';
        });
    </script>
    <input type="text" name="Email" placeholder="Veuillez entrer votre adresse email" required>
    <input type="submit" value="Se connecter" name ="formsend" id="formsend" >
    </div>
    
    </form>
    </div>
    <div class="signup-link">
    <p>Pas encore de compte ? <a href="inscription.php">Inscrivez-vous ici</a>.</p>
    </div>

    
    <?php 
    

    if(isset($_POST['formsend'])){

        extract($_POST);

        
        if(!empty($Pseudo) && !empty($Password)  && !empty($Email)){
    
            $reponse = $pdo ->prepare("select * from users where Pseudo = :Pseudo");
            $reponse -> execute([
                'Pseudo' => $Pseudo
                ]);
            $result = $reponse->fetch();
            if($result==true){
                $hashpassword = $result['Password'];
                $verEmail = $result['Email'];
                if(password_verify($Password, $hashpassword)){
                    echo"Le mot de passe est bon";
                }else{
                    echo"Le mot de passe est incorrect ";
                }
                if($verEmail == $Email ){
                    echo"L'email est bon.";
                }else{
                    echo"L'email est incorrect";
                }
                if(password_verify($Password, $hashpassword) && $verEmail == $Email){
                    $_SESSION['Pseudo'] = $Pseudo;
                    header("Location: index.html");
                    exit();
                }
            }else{
                echo"Le pseudo ".$Pseudo." n'existe pas";
            }
        }
        include 'connection.php';
        global $pdo;
        
        
    }

    ?>
</body>
</html>