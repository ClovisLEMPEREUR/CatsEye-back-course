// ******************************************************
// *** EXERCICES 2 BIS - CONNEXION / AUTHENTIFICATION ***
// ******************************************************

// QUESTION 1) 
app.get('/getConnexion/:login/:password',(req,res)=>{
    let gLogin=req.params.login;
    let gPassword=req/params.password;
/*
L'url ci-dessus permet de demander l'authentification d'un utilisateur.
La requête doit tester l'existance du couple login/password et retourner :
Cas valide : l'id de l'utilisateur
Cas non valide : "-1"
=> Ecrivez la requête et insérez là dans le code ci-dessous entre les quotes ` => [Alt Gr + 7].
*/
    let qr = `requete`; 

    db.query(qr,(err,result)=>{
        if(err){
            console.log(err,'err');
        }
        if(result.length>0){
            res.send({
                message:'Authentification réussie',
                data:result
            });
        } else {
            res.send({
                message:`Authentification impossible pour ${gLogin}`,
            });
        }
    });
});