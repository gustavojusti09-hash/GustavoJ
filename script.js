class ComponenteMonitor {
    constructor(elemento) {
        this.elemento = elemento;
    }

    atualizar(valor) {
        const span = this.elemento.querySelector("span");
        if (span) {
            span.textContent = valor;
        }
    }
}

class CardHardware extends ComponenteMonitor {
    atualizarInterface(valor, tipo) {
        this.atualizar(valor);

        let critico = false;

        if (tipo === "cpu" && valor > 90) {
            critico = true;
        } else if (tipo === "temperatura" && valor > 75) {
            critico = true;
        }

        if (critico) {
            this.elemento.classList.add("alerta-critico");
        } else {
            this.elemento.classList.add("card");
            this.elemento.classList.remove("alerta-critico");
        }
    }
}

const cpu = new CardHardware(document.getElementById("cpu"));
const ram = new CardHardware(document.getElementById("ram"));
const temp = new CardHardware(document.getElementById("temp"));

setInterval(() => {
    fetch("/api/status")
        .then(res => res.json())
        .then(data => {
            cpu.atualizarInterface(data.cpu, "cpu");
            ram.atualizarInterface(data.ram, "ram");
            temp.atualizarInterface(data.temperatura, "temperatura");
        })
        .catch(err => console.error("Erro ao buscar dados:", err));
}, 2000);