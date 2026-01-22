// script.js



// =========================
// STATUS DA LOJA
// =========================
function updateStoreStatus() {
    const statusElement = document.getElementById("store-status");
    if (!statusElement) return;

    const statusText = statusElement.querySelector(".status-text");
    const now = new Date();
    const day = now.getDay();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const schedule = {
        0: { open: 9 * 60, close: 13 * 60 },
        1: null,
        2: { open: 10 * 60, close: 19 * 60 + 30 },
        3: { open: 10 * 60, close: 23 * 60 },
        4: { open: 10 * 60, close: 23 * 60 },
        5: { open: 10 * 60, close: 23 * 60 },
        6: { open: 10 * 60, close: 23 * 60 + 30 }
    };

    const today = schedule[day];
    const isOpen = today &&
        currentMinutes >= today.open &&
        currentMinutes <= today.close;

    statusElement.classList.toggle("open", isOpen);
    statusElement.classList.toggle("closed", !isOpen);
    statusText.textContent = isOpen ? "Aberto Agora" : "Fechado Agora";
}

// =========================
// CARRINHO
// =========================
let cart = [];
let cartTotal = 0;

function addToCart(nome, preco) {
    cart.push({ nome, preco });
    cartTotal += preco;

    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("cart-total").innerText = cartTotal.toFixed(2);
    document.getElementById("cart-button").style.display = "flex";

    renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";

    cart.forEach((item, index) => {
        container.innerHTML += `
            <div class="cart-item">
                <span>${item.nome}</span>
                <span>R$ ${item.preco.toFixed(2)}</span>
                <button class="btn-remove" onclick="removeFromCart(${index})">✕</button>
            </div>
        `;
    });
}

function removeFromCart(index) {
    cartTotal -= cart[index].preco;
    cart.splice(index, 1);

    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("cart-total").innerText = cartTotal.toFixed(2);

    if (cart.length === 0) {
        document.getElementById("cart-button").style.display = "none";
        document.getElementById("cart-modal").classList.remove("active");
    }

    renderCartItems();
}

function toggleCart() {
    document.getElementById("cart-modal").classList.toggle("active");
}

// =========================
// JANTINHA COMPLETA
// =========================
function confirmarJantinha() {
    const opcaoSelecionada = document.querySelector('input[name="espeto"]:checked');

    if (!opcaoSelecionada) {
        alert("Selecione um espetinho antes de confirmar.");
        return;
    }

    const nomeEspeto = opcaoSelecionada.value;
    const nomeProduto = `Jantinha Completa (${nomeEspeto})`;
    const preco = 19.90;

    addToCart(nomeProduto, preco);
    fecharModalEspeto();
}

// Opção de troco //
function toggleTroco(show) {
    const trocoField = document.getElementById("troco-field");
    trocoField.style.display = show ? "block" : "none";
}

// =========================
// FINALIZAR PEDIDO
// =========================
function finalizarPedido() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "🛒 *NOVO PEDIDO*\n\n";
    cart.forEach(item => {
        mensagem += `• ${item.nome} — R$ ${item.preco.toFixed(2)}\n`;
    });

    mensagem += `\n💰 *Total:* R$ ${cartTotal.toFixed(2)}\n\n`;
    const observacoes = document.getElementById("order-notes-input")?.value.trim();

    if (observacoes) {
        mensagem += `📝 *Observações:*\n${observacoes}\n\n`;
    }


    const delivery = document.querySelector('input[name="deliveryType"]:checked');

    if (delivery) {
        if (delivery.value === "entrega") {
            const endereco = document.getElementById("address-input").value.trim();
            if (!endereco) {
                alert("Digite o endereço para entrega!");
                return;
            }
            mensagem += `🚚 *Entrega*\n📍 ${endereco}\n`;
        } else {
            mensagem += "🏪 *Retirada no local*\n";
        }
    }

    // Forma de pagamento
    const paymentMethod = document.querySelector(
        'input[name="paymentMethod"]:checked'
    )?.value;

    if (paymentMethod) {
        mensagem += `\n💳 *Forma de pagamento:* ${paymentMethod}\n`;

        if (paymentMethod === "Dinheiro") {
            const troco = document.getElementById("troco-input").value.trim();
            if (troco) {
                mensagem += `💰 *Troco:* ${troco}\n`;
            }
        }
    }




    const telefone = "5519992735588";
    window.open(
        `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`,
        "_blank"
    );
}

// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", () => {
    updateStoreStatus();
    setInterval(updateStoreStatus, 30000);

    // Entrega / Retirada (VERSÃO SIMPLES)
    const radios = document.querySelectorAll('input[name="deliveryType"]');
    const addressField = document.getElementById("address-field");

    if (radios.length && addressField) {
        addressField.style.display = "none";

        radios.forEach(radio => {
            radio.addEventListener("change", () => {
                addressField.style.display =
                    radio.value === "entrega" && radio.checked
                        ? "block"
                        : "none";
            });
        });
    }
    // =========================
    // BOTÕES DA HOME (NAVEGAÇÃO)
    // =========================
    const btnCardapio = document.getElementById("btn-cardapio");
    if (btnCardapio) {
        btnCardapio.addEventListener("click", () => {
            window.location.href = "cardapio.html";
        });
    }

    const btnMenuCarnes = document.getElementById("btn-menu-carnes");
    if (btnMenuCarnes) {
        btnMenuCarnes.addEventListener("click", () => {
            window.location.href = "menu-carnes.html";
        });
    }

    applyPremiumBadges();


});


// =========================
// NAVEGAÇÃO DE CATEGORIAS
// =========================
function scrollToCategory(id) {
    document.getElementById(id).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    document.querySelectorAll('.cat-pill')
        .forEach(btn => btn.classList.remove('active'));

    event.target.classList.add('active');
}

// =========================
// MODAL JANTINHA
// =========================
function abrirModalEspeto() {
    document.getElementById('modal-espeto').classList.add('active');
}

function fecharModalEspeto() {
    document.getElementById('modal-espeto').classList.remove('active');
}
