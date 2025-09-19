
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register Page</title>
    <link rel="stylesheet" href="inscription.css">
</head>
<body>


    <?php include 'connection.php'; ?>

    <div class="formulaire">
    <form action="" method="post">
    <div class="elements">
        <input type="text" name="Pseudo" placeholder="Veuillez entrer votre pseudo" required>
        <input type="password" name="Password" id="Password" placeholder="Veuillez entrer votre mot de passe" required>
        <input type="password" name="cPassword" id="cPassword" placeholder="Confirmer le mot de passe" required>
        <label><input type="checkbox" id="togglePassword"> Afficher les mots de passe</label>
        <script>

            document.getElementById('togglePassword').addEventListener('change', function () {
            const pw1 = document.getElementById('Password');
            const pw2 = document.getElementById('cPassword');

            const type = this.checked ? 'text' : 'password';
            pw1.type = type;
            pw2.type = type;
            });
        </script>
        <input type="text" name="Email" placeholder="Veuillez entrer votre adresse email" required>
        <input type="submit" value="Créer" name="formsend" id="formsend">
        </div>
    </form>
    </div>
    <div class="back-link">
    <a href="login.php">← Retour à la page de connexion</a>
    </div>

    <?php 
    
    if(isset($_POST['formsend'])){
        extract($_POST);

        if(!empty($Pseudo) && !empty($Password) && !empty($cPassword) && !empty($Email)){
            if($Password == $cPassword){
                $options = [
                    'cost' => 12,
                ];
                $hashpass= password_hash($Password, PASSWORD_BCRYPT, $options);
                include 'connection.php';
                global $pdo;
                $ps = $pdo ->prepare("select Pseudo from users where Pseudo = :Pseudo");
                $ps -> execute([
                    'Pseudo' => $Pseudo]);
                $result = $ps -> rowCount();
                
                if ($result == 0){
                    $reponse = $pdo ->prepare("insert into users(Pseudo,Password,Email) values(:Pseudo,:Password,:Email)");
                    $reponse -> execute([
                        'Pseudo' => $Pseudo,
                        'Password' => $hashpass,
                        'Email' => $Email]);
                        echo "Utilisateur créé";
                }else{
                    echo "Ce pseudo existe déjà";
                }
            } else {
                echo"Les mots de passes ne correspondent pas";
            }
           
        }
        

    }

    ?>
</body>
</html>