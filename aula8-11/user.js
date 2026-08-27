var users = JSON.parse(localStorage.getItem("users")) || [];
var Logado = JSON.parse(localStorage.getItem("Logado")) || {};
var userLogado = document.getElementById("userLogado"); // acesso com a html
var usersLista = document.getElementById("usersLista")
if(usersLista){
    let i = 0;
   users.forEach( (u) => {
        let tdName = document.createElement("td");
        tdName.innerHTML = u.nome;

        let tdEmail = document.createElement("td");
        tdEmail.innerHTML = u.email;

        let tdAction = document.createElement("td");
        let btV = document.createElement("a");
        btV.innerHTML = "V";
        btV.classList.add("Show");
        btV.id = i;
        tdAction.appendChild(btV);

        let span = document.createElement("span");
        span.innerHTML = " - ";
        tdAction.appendChild(span);

        let btX = document.createElement("a");
        btX.innerHTML = "X";
        btX.classList.add("remove");
        tdAction.appendChild(btX);

        let tr = document.createElement("tr");
        tr.appendChild(tdName);
        tr.appendChild(tdEmail);
        tr.appendChild(tdAction);

        usersLista.appendChild(tr);
        //i = i + 1;
        //i += 1;
        i ++;
    });
    
}



 
var botoesV = document.querySelectorAll(".show");
botoesV.forEach((b) => {
    b.addEventListener("click", () =>{
        const id = b.id;
        b.innerHTML = users[id]. nascimento;
    })
})

if(userLogado){
    if(Logado)
        userLogado.innerHTML = "Olá " + JSON.stringify(Logado.nome )
}
    



var formR = document.getElementById("formRegister");
if(formR)
    formR.addEventListener("click", (e) => {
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

    const modalRegister = document.getElementById("modalRegister");
    modalRegister.classList.remove("flex");
    modalRegister.classList.add("hidden")
    window.location.href = "painel.html"
    
})


var formL = document.getElementById("formLogin");
if(formL)
formL.addEventListener("click", (e) => {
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

