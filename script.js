
let botao = document.querySelector("#botao");

botao.addEventListener("click", () => {
   let email = document.querySelector("#email");
    let adress = document.querySelector("#endereco");
    let telefone = document.querySelector("#telefone");
    
    localStorage.setItem("email", email.value);
    localStorage.setItem("adress", adress.value);
    localStorage.setItem("telefone", telefone.value);
        
})
