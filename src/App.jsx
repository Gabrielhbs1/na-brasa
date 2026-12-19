import { useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  X,
  Flame,
  ArrowRight,
  MapPin,
  User,
  CreditCard,
} from "lucide-react";
import "./styles/global.css";

const produtos = [
  { id: 1, nome: "Brasa Clássico", descricao: "Pão brioche, hambúrguer artesanal, queijo, alface, tomate e molho da casa.", preco: 24.9, categoria: "Hambúrgueres", imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700" },
  { id: 2, nome: "Brasa Bacon", descricao: "Hambúrguer artesanal, cheddar cremoso, bacon crocante e maionese temperada.", preco: 29.9, categoria: "Hambúrgueres", imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700" },
  { id: 3, nome: "Brasa Salada", descricao: "Hambúrguer artesanal, queijo, alface fresca, tomate e molho especial.", preco: 26.9, categoria: "Hambúrgueres", imagem: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700" },
  { id: 4, nome: "Brasa Egg", descricao: "Hambúrguer artesanal, queijo derretido, ovo e molho especial.", preco: 28.9, categoria: "Hambúrgueres", imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700" },
  { id: 5, nome: "Duplo da Casa", descricao: "Dois hambúrgueres, queijo em dobro, cebola caramelizada e molho especial.", preco: 34.9, categoria: "Especiais", imagem: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700" },
  { id: 6, nome: "Cheddar & Cebola", descricao: "Hambúrguer artesanal, cheddar cremoso e cebola caramelizada.", preco: 32.9, categoria: "Especiais", imagem: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=700" },
  { id: 7, nome: "Frango Crocante", descricao: "Frango empanado crocante, queijo, alface e molho especial.", preco: 27.9, categoria: "Especiais", imagem: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700" },
  { id: 8, nome: "Combo Clássico", descricao: "Brasa Clássico acompanhado de batata frita e refrigerante.", preco: 36.9, categoria: "Combos", imagem: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700" },
  { id: 9, nome: "Combo Bacon", descricao: "Brasa Bacon acompanhado de batata frita e refrigerante.", preco: 41.9, categoria: "Combos", imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700" },
  { id: 10, nome: "Combo Duplo", descricao: "Duplo da Casa, batata frita e refrigerante.", preco: 46.9, categoria: "Combos", imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700" },
  { id: 11, nome: "Batata Frita", descricao: "Porção de batatas fritas crocantes com 300g.", preco: 18.9, categoria: "Porções", imagem: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700" },
  { id: 12, nome: "Batata com Cheddar", descricao: "Batata frita coberta com cheddar e bacon crocante.", preco: 26.9, categoria: "Porções", imagem: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=700" },
  { id: 13, nome: "Anéis de Cebola", descricao: "Anéis de cebola empanados e crocantes.", preco: 21.9, categoria: "Porções", imagem: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=700" },
  { id: 14, nome: "Coca-Cola", descricao: "Lata 350ml.", preco: 6, categoria: "Bebidas", imagem: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700" },
  { id: 15, nome: "Guaraná", descricao: "Lata 350ml.", preco: 6, categoria: "Bebidas", imagem: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700" },
  { id: 16, nome: "Suco Natural", descricao: "Suco natural geladinho.", preco: 9, categoria: "Bebidas", imagem: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700" },
  { id: 17, nome: "Milk-shake", descricao: "Milk-shake cremoso de chocolate.", preco: 16.9, categoria: "Bebidas", imagem: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700" },
  { id: 18, nome: "Brownie", descricao: "Brownie de chocolate com casquinha crocante.", preco: 12.9, categoria: "Sobremesas", imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700" },
  { id: 19, nome: "Pudim da Casa", descricao: "Pudim artesanal com calda de caramelo.", preco: 9.9, categoria: "Sobremesas", imagem: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700" },
];

const categorias = ["Todos", "Hambúrgueres", "Especiais", "Combos", "Porções", "Bebidas", "Sobremesas"];
const WHATSAPP_NUMBER = "5514981894349"; // Número informado para receber os pedidos
const moeda = (valor) => valor.toFixed(2).replace(".", ",");

function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [carrinho, setCarrinho] = useState([]);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [nomeCliente, setNomeCliente] = useState("");
  const [tipoEntrega, setTipoEntrega] = useState("Entrega");
  const [endereco, setEndereco] = useState("");
  const [pagamento, setPagamento] = useState("Pix");
  const [observacoes, setObservacoes] = useState("");

  const produtosFiltrados = categoriaAtiva === "Todos"
    ? produtos
    : produtos.filter((produto) => produto.categoria === categoriaAtiva);

  const adicionarProduto = (produto) => {
    setCarrinho((atual) => {
      const existe = atual.find((item) => item.id === produto.id);
      if (existe) return atual.map((item) => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item);
      return [...atual, { ...produto, quantidade: 1 }];
    });
    setCarrinhoAberto(true);
  };

  const alterarQuantidade = (id, quantidade) => {
    if (quantidade <= 0) {
      setCarrinho((atual) => atual.filter((item) => item.id !== id));
      return;
    }
    setCarrinho((atual) => atual.map((item) => item.id === id ? { ...item, quantidade } : item));
  };

  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  const quantidadeTotal = carrinho.reduce((soma, item) => soma + item.quantidade, 0);

  const finalizarPedido = (event) => {
    event.preventDefault();
    if (!carrinho.length) {
      alert("Adicione pelo menos um produto ao pedido.");
      return;
    }
    if (!nomeCliente.trim()) {
      alert("Informe seu nome para continuar.");
      return;
    }
    if (tipoEntrega === "Entrega" && !endereco.trim()) {
      alert("Informe o endereço para entrega.");
      return;
    }

    const itens = carrinho.map((item) =>
      `• ${item.quantidade}x ${item.nome} — R$ ${moeda(item.preco * item.quantidade)}`
    ).join("\n");

    const mensagem = [
      "Olá! Gostaria de fazer um pedido no *NA BRASA* 🔥",
      "",
      "*RESUMO DO PEDIDO*",
      itens,
      "",
      `*Total: R$ ${moeda(total)}*`,
      "",
      "*DADOS DO CLIENTE*",
      `Nome: ${nomeCliente.trim()}`,
      `Tipo: ${tipoEntrega}`,
      ...(tipoEntrega === "Entrega" ? [`Endereço: ${endereco.trim()}`] : []),
      `Pagamento: ${pagamento}`,
      ...(observacoes.trim() ? [`Observações: ${observacoes.trim()}`] : []),
      "",
      "Aguardo a confirmação. Obrigado!",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="site">
      <header className="header">
        <a href="#inicio" className="logo">
          <span className="logo-icon"><Flame size={25} /></span>
          <span>NA <strong>BRASA</strong></span>
        </a>
        <nav className="navigation">
          <a href="#inicio">Início</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#sobre">Nossa história</a>
        </nav>
        <button className="cart-button" onClick={() => setCarrinhoAberto(true)}>
          <ShoppingBag size={19} />
          <span>Meu pedido</span>
          <span className="cart-count">{quantidadeTotal}</span>
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow"><Flame size={16} /> SABOR DE VERDADE</span>
            <h1>O sabor que vem<br />direto da <span>brasa.</span></h1>
            <p>Hambúrguer artesanal, ingredientes selecionados e aquele sabor que só uma boa chapa consegue entregar.</p>
            <a href="#cardapio" className="primary-button">Explorar cardápio <ArrowRight size={18} /></a>
            <div className="hero-note"><span>●</span> FEITO NA CHAPA. SERVIDO COM VONTADE.</div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000" alt="Hambúrguer artesanal" />
            <div className="image-stamp"><Flame size={25} /><span>NA BRASA</span><small>DESDE SEMPRE</small></div>
          </div>
        </section>

        <section className="brand-strip">
          <span>HAMBÚRGUER ARTESANAL</span><span>✳</span><span>INGREDIENTES FRESCOS</span><span>✳</span><span>SABOR DE VERDADE</span>
        </section>

        <section className="menu-section" id="cardapio">
          <div className="section-heading">
            <div><span className="eyebrow">ESCOLHA O SEU FAVORITO</span><h2>Nosso <span>cardápio.</span></h2></div>
            <p>Preparado na hora, com ingredientes selecionados e muito sabor.</p>
          </div>
          <div className="category-list">
            {categorias.map((categoria) => (
              <button key={categoria} className={categoriaAtiva === categoria ? "category active" : "category"} onClick={() => setCategoriaAtiva(categoria)}>{categoria}</button>
            ))}
          </div>
          <div className="products-grid">
            {produtosFiltrados.map((produto) => (
              <article className="product-card" key={produto.id}>
                <div className="product-image"><img src={produto.imagem} alt={produto.nome} /><span className="product-category">{produto.categoria}</span></div>
                <div className="product-info">
                  <h3>{produto.nome}</h3><p>{produto.descricao}</p>
                  <div className="product-bottom"><strong>R$ {moeda(produto.preco)}</strong><button className="add-button" onClick={() => adicionarProduto(produto)} aria-label={`Adicionar ${produto.nome}`}><Plus size={20} /></button></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div className="about-image"><img src="https://images.unsplash.com/photo-1558030006-450675393462?w=1000" alt="Hambúrguer sendo preparado" /></div>
          <div className="about-content">
            <span className="eyebrow">MAIS QUE UM HAMBÚRGUER</span><h2>O segredo está no <span>preparo.</span></h2>
            <p>Acreditamos que comida boa começa com ingredientes de qualidade, cuidado em cada detalhe e aquele toque especial da chapa quente.</p>
            <p>Aqui, cada pedido é preparado com vontade de entregar uma experiência de verdade.</p>
            <a href="#cardapio" className="text-link">Conheça nosso cardápio <ArrowRight size={17} /></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#inicio" className="logo footer-logo"><Flame size={23} /> NA <strong>BRASA</strong></a>
        <p>Feito na chapa. Servido com vontade.</p>
        <span>Projeto demonstrativo desenvolvido pela BERBONE STUDIO.</span>
      </footer>

      {carrinhoAberto && (
        <div className="cart-overlay" onClick={() => setCarrinhoAberto(false)}>
          <aside className="cart-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cart-header">
              <div><span className="eyebrow">SEU PEDIDO</span><h2>Meu carrinho</h2></div>
              <button className="close-cart" onClick={() => setCarrinhoAberto(false)} aria-label="Fechar carrinho"><X size={23} /></button>
            </div>

            <div className="cart-items">
              {carrinho.length === 0 ? (
                <div className="empty-cart"><ShoppingBag size={40} /><h3>Seu carrinho está vazio.</h3><p>Escolha algo delicioso no nosso cardápio.</p></div>
              ) : carrinho.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info"><h3>{item.nome}</h3><span>R$ {moeda(item.preco * item.quantidade)}</span></div>
                  <div className="quantity-control">
                    <button onClick={() => alterarQuantidade(item.id, item.quantidade - 1)} aria-label="Diminuir quantidade"><Minus size={14} /></button>
                    <span>{item.quantidade}</span>
                    <button onClick={() => alterarQuantidade(item.id, item.quantidade + 1)} aria-label="Aumentar quantidade"><Plus size={14} /></button>
                  </div>
                </div>
              ))}
            </div>

            {carrinho.length > 0 && (
              <form className="checkout-form" onSubmit={finalizarPedido}>
                <div className="cart-total"><span>Total do pedido</span><strong>R$ {moeda(total)}</strong></div>
                <label><span><User size={15} /> Seu nome</span><input value={nomeCliente} onChange={(e) => setNomeCliente(e.target.value)} placeholder="Digite seu nome" required /></label>
                <label><span><MapPin size={15} /> Como deseja receber?</span>
                  <select value={tipoEntrega} onChange={(e) => setTipoEntrega(e.target.value)}><option value="Entrega">Entrega</option><option value="Retirada no local">Retirada no local</option></select>
                </label>
                {tipoEntrega === "Entrega" && (
                  <label><span><MapPin size={15} /> Endereço de entrega</span><textarea value={endereco} onChange={(e) => setEndereco(e.target.value)} placeholder="Rua, número, bairro e complemento" rows="2" required /></label>
                )}
                <label><span><CreditCard size={15} /> Forma de pagamento</span>
                  <select value={pagamento} onChange={(e) => setPagamento(e.target.value)}><option>Pix</option><option>Dinheiro</option><option>Cartão de crédito</option><option>Cartão de débito</option></select>
                </label>
                <label><span>Observações (opcional)</span><textarea value={observacoes} onChange={(e) => setObservacoes(e.target.value)} placeholder="Ex.: tirar cebola, ponto da carne..." rows="2" /></label>
                <button className="checkout-button" type="submit">Enviar pedido pelo WhatsApp <ArrowRight size={18} /></button>
                <small className="checkout-note">Você poderá conferir e enviar a mensagem pelo WhatsApp.</small>
              </form>
            )}
          </aside>
        </div>
      )}

      <button className="floating-cart" onClick={() => setCarrinhoAberto(true)} aria-label="Abrir carrinho"><ShoppingBag size={21} /><span>{quantidadeTotal}</span></button>
    </div>
  );
}

export default App;
