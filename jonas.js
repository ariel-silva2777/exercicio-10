function multi(){
    let n1 = parseInt(document.getElementById("num1").value);
    let n2 = parseInt(document.getElementById("num2").value);
    let resultado = n1*n2;
    document.getElementById("res").innerHTML = `${resultado}`;
}
const btn = document.getElementById("meubutao");
btn.addEventListener("click", function(){
    Swal.fire({
        title: "calculo concluido",
        text: "",
        icon: "sucess",
        confirmButtonText:"ok",
    });
});