
const form_cadastro = document.getElementById('form_cadastro');
const container_cards = document.getElementById('container_cards');
const barra_busca = document.getElementById('barra_busca');

const total_itens_txt = document.getElementById('total_itens');
const total_repetidos_txt = document.getElementById('total_repetidos');
const itens_unicos_txt = document.getElementById('itens_unicos');

let qtd_total = 0;
let qtd_repetidos = 0;
let qtd_unicos = 0;

function atualizar_placar() {
    total_itens_txt.textContent = qtd_total;
    total_repetidos_txt.textContent = qtd_repetidos;
    itens_unicos_txt.textContent = qtd_unicos;
}

form_cadastro.addEventListener('submit', function(evento) {
    evento.preventDefault(); // n vai deixar a página de recarregar


    const nome = document.getElementById('nome_item').value;
    const imagem = document.getElementById('link_imagem').value;
    const raridade = document.getElementById('raridade_ninja').value;
    const eh_repetido = document.getElementById('item_repetido').checked;

  
    const card_novo = document.createElement('div');
    card_novo.classList.add('card_ninja');
    
    
    card_novo.dataset.raridade = raridade;

    const tag_img = document.createElement('img');
    tag_img.src = imagem;
    tag_img.alt = nome;

    const tag_nome = document.createElement('h3');
    tag_nome.textContent = nome;

    const tag_raridade = document.createElement('p');
    tag_raridade.textContent = 'Rank: ' + raridade.toUpperCase();

    const tag_status = document.createElement('span');
    if (eh_repetido) {
        tag_status.textContent = ' (Repetida)';
        tag_status.classList.add('status_repetido');
    } else {
        tag_status.textContent = ' (Única)';
        tag_status.classList.add('status_unica');
    }
    tag_nome.appendChild(tag_status);

 
    const botao_visual = document.createElement('button');
    botao_visual.textContent = '⭐ Favoritar / Troca';
    botao_visual.type = 'button';
    botao_visual.addEventListener('click', function() {
        card_novo.classList.toggle('card_modificado');
    });

  
    const botao_excluir = document.createElement('button');
    botao_excluir.textContent = '🗑️ Excluir';
    botao_excluir.type = 'button';
    botao_excluir.addEventListener('click', function() {
      
        card_novo.remove(); 

      
        qtd_total--;
        if (eh_repetido) {
            qtd_repetidos--;
        } else {
            qtd_unicos--;
        }
        atualizar_placar();
    });

    card_novo.appendChild(tag_img);
    card_novo.appendChild(tag_nome);
    card_novo.appendChild(tag_raridade);
    card_novo.appendChild(botao_visual);
    card_novo.appendChild(botao_excluir);

   
    container_cards.appendChild(card_novo);

  
    qtd_total++;
    if (eh_repetido) {
        qtd_repetidos++;
    } else {
        qtd_unicos++;
    }
    atualizar_placar();

    // Limpa os campos do formulário
    form_cadastro.reset();
});


barra_busca.addEventListener('input', function() {
    const termo_pesquisa = barra_busca.value.toLowerCase();
    
    // vai pg td os cards de ninjas criados
    const todos_os_cards = document.querySelectorAll('.card_ninja');

    todos_os_cards.forEach(function(card) {
        // Procura o h3 dentro daquele card
        const nome_ninja = card.querySelector('h3').textContent.toLowerCase();

        
        if (nome_ninja.includes(termo_pesquisa)) {
            card.style.display = 'block'; 
        } else {
            card.style.display = 'none';  
        }
    });
});














   


  




