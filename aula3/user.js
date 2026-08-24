var users = JSON.parse(localStorage.getItem("users")) || [];
var loggedUser = JSON.parse(localStorage.getItem("logado")) || [];
var formR = document.getElementById("formRegister");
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
        window.location.href = "painel.html"
    } else{
       console.log("Usuário Inválido") 
    }
})