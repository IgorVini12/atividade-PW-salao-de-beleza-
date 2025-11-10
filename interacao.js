window.onload = function () {
    mostrarAgendamentos();
};

function agendar() {
    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const servico = document.getElementById("servico").value;
    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;

    if (!nome || !telefone || !servico || !data || !horario) {
        alert("Preencha todos os campos antes de agendar");
        return;
    }

    let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
    const novoAgendamento = { nome, telefone, servico, data, horario };
    agendamentos.push(novoAgendamento);
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
    mostrarAgendamentos();

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("servico").value = "";
    document.getElementById("data").value = "";
    document.getElementById("horario").value = "";
}

function mostrarAgendamentos() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

    agendamentos.forEach((ag, index) => {
        const item = document.createElement("li");
        item.textContent = `${ag.nome} - ${ag.telefone} | ${ag.servico} | ${ag.data} às ${ag.horario}`;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.style.marginLeft = "10px";
        botaoExcluir.style.color = "white";
        botaoExcluir.style.background = "red";
        botaoExcluir.style.border = "none";
        botaoExcluir.style.padding = "4px 8px";
        botaoExcluir.style.borderRadius = "5px";
        botaoExcluir.style.cursor = "pointer";

        botaoExcluir.onclick = function () {
            excluirAgendamento(index);
        };

        item.appendChild(botaoExcluir);
        lista.appendChild(item);
    });
}

function excluirAgendamento(index) {
    let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
    agendamentos.splice(index, 1);
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
    mostrarAgendamentos();
}
