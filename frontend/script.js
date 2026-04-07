let historico = [];

function trocarTela(id) {
  document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function irCadastro() {
  historico.push('home');
  trocarTela('cadastro');
}

function irLista() {
  historico.push('home');
  carregarImoveis();
  trocarTela('lista');
}

function voltar() {
  const ultima = historico.pop();
  if (ultima) trocarTela(ultima);
}

function irHome() {
  historico = [];
  trocarTela('home');
}

function cadastrarPessoa() {
  fetch('http://localhost:3000/pessoas', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({
      cpf: cpfPessoa.value,
      nome: nomePessoa.value,
      telefone: telefonePessoa.value,
      email: emailPessoa.value
    })
  })
  .then(r => r.json())
  .then(d => {
    alert('✅ Sucesso! ' + d.mensagem);
    cpfPessoa.value = '';
    nomePessoa.value = '';
    telefonePessoa.value = '';
    emailPessoa.value = '';
  })
  .catch(() => alert('❌ Erro ao cadastrar pessoa'));
}

function cadastrarImovel() {
  fetch('http://localhost:3000/imoveis', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({})
  })
  .then(r => r.json())
  .then(d => alert(d.mensagem))
  .catch(() => alert('❌ Erro ao cadastrar imóvel'));
}
  