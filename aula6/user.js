var users = JSON.parse(localStorage.getItem("users")) || [];
var Logado = JSON.parse(localStorage.getItem("Logado")) || {};
var userLogado = document.getElementById("userLogado"); // acesso com a html
var usersLista = document.getElementById("usersLista")
if(usersLista)
usersLista.innerHTML = JSON.stringify(users,null, 4)
    

if(userLogado){
    if(Logado)
        userLogado.innerHTML = "Olá " + JSON.stringify(Logado.nome )
}
    



var formR = document.getElementById("formRegister");
if(formR)
    formR.addEventListener("submit", (e) => {
    e.preventDefault(); //impede atualizar a tela

    let name = document.getElementById("iName").value
    let email = document.getElementById("iEmail").value
    let pass = document.getElementById("iPass").value
    let birth = document.getElementById("iBirth").value

    const user = {
        nome: name,
        email: email,
        senha: pass,
        nascimento: birth
    }
    users.push(user)
    localStorage.setItem("users", JSON.stringify(users))
    
    
})


var formL = document.getElementById("formLogin");
if(formL)
formL.addEventListener("submit", (e) => {
    e.preventDefault();

    let email = document.getElementById("iEmailLogin").value
    let pass = document.getElementById("iPassLogin").value

    let user = users.find( u => {
        return  u.email == email
    } )

    if(!user){
          console.log("Usuário não encontrado")
    return

    }

    if(user.senha == pass){
        console.log("Usuário Logado")

        localStorage.setItem("Logado", JSON.stringify(user))
        
        window.location.href = "painel.html"
    } else{
       console.log("Usuário Inválido") 
    }
})

