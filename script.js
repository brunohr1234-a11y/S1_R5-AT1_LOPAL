let opçao
do {
    opçao = Number(prompt("escolha uma opção:\n" +
        "1 - Inserir produto\n" +
        "2 - Listar produtos\n" +
        "3 - Sair"
    ));

switch (opcao) {
        case 1:
            alert("Inserir produto");
            break;
        case 2:
            alert("Listar produtos");
            break;
        case 3:
           
            break;
        default:
            alert("Opção inválida");
            break;
    

}} while (opcao !== 3);