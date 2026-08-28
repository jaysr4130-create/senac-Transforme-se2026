var users = JSON.parse(localStorage.getItem("users")) || [];
var Logado = JSON.parse(localStorage.getItem("Logado")) || {};
var userLogado = document.getElementById("userLogado"); // acesso com a html


function createButton(text, classes, i) {
    let bt = document.createElement("a");
    bt.innerHTML = text;


    classes.forEach(c => {
        bt.classList.add(c);
    });


    bt.classList.add("cursor-pointer");
    bt.classList.add("shadow-lg");
    bt.classList.add("mr-2");
    bt.classList.add("p-2");
    bt.classList.add("px-4");
    bt.classList.add("hover:shadow-inner");
    bt.classList.add("ml-auto");

    bt.classList.add("roudend");

    bt.dataset.id = i;
    return bt;
}


var usersLista = document.getElementById("usersLista")
if (usersLista) {
    let i = 0;
    users.forEach((u) => {
        let tdName = document.createElement("td");
        tdName.innerHTML = u.nome;

        let tdEmail = document.createElement("td");
        tdEmail.innerHTML = u.email;

        let tdAction = document.createElement("td");
        tdAction.appendChild(createButton("V", ["show","bg-primary"], i));

        let span = document.createElement("span");
        span.innerHTML = " - ";
        tdAction.appendChild(span);



        tdAction.appendChild(createButton("X",  ["remove","bg-red"], i));



        let tr = document.createElement("tr");
        tr.appendChild(tdName);
        tr.appendChild(tdEmail);
        tr.appendChild(tdAction);

        usersLista.appendChild(tr);
        //i = i + 1;
        //i += 1;
        i++;
    });

}




var botoesV = document.querySelectorAll(".show");
botoesV.forEach((b) => {
    b.addEventListener("click", () => {
        const id = b.dataset.id;
        b.innerHTML = users[id].nascimento;
    })
})

var botoesX = document.querySelectorAll(".remove");
botoesX.forEach((b) => {
    b.addEventListener("click", () => {
        const id = b.dataset.id
        users.splice(id, 1);
        localStorage.setItem("users", JSON.stringify(users));
        window.location.href = "painel.html"



    })
})

if (userLogado) {
    if (Logado)
        userLogado.innerHTML = "Olá " + JSON.stringify(Logado.nome)
}


//

var formR = document.getElementById("formRegister");
if (formR)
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
if (formL)
    formL.addEventListener("click", (e) => {
        e.preventDefault();

        let email = document.getElementById("iEmailLogin").value
        let pass = document.getElementById("iPassLogin").value

        let user = users.find(u => {
            return u.email == email
        })

        if (!user) {
            console.log("Usuário não encontrado")
            return

        }

        if (user.senha == pass) {
            console.log("Usuário Logado")

            localStorage.setItem("Logado", JSON.stringify(user))

            window.location.href = "painel.html"
        } else {
            console.log("Usuário Inválido")
        }
    })

