# 🚀 Portfólio de Desenvolvedor Web

Um portfólio moderno, responsivo e profissional criado com HTML5 e CSS3, ideal para programadores web showcasearem seus trabalhos e habilidades.

## 📋 Características

✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile  
✅ **Seções Completas** - Hero, Sobre, Habilidades, Projetos, Contato  
✅ **Animações Suaves** - Efeitos de scroll e transições elegantes  
✅ **Formulário de Contato** - Com validação básica  
✅ **Redes Sociais** - Links para suas redes profissionais  
✅ **Performance** - Código otimizado e leve  
✅ **SEO Friendly** - Estrutura semântica HTML5  

## 📁 Estrutura de Arquivos

```
portfolio/
├── index.html      # Página principal
├── style.css       # Estilos CSS
└── script.js       # Funcionalidades JavaScript
```

## 🛠️ Como Usar

### 1. Abrir no Navegador
Simplesmente abra o arquivo `index.html` em seu navegador:
- Clique duplo no arquivo `index.html`
- Ou arraste para o navegador

### 2. Personalizar as Informações

Edite o arquivo `index.html` e altere:

**Seu Nome e Descrição (linha ~40):**
```html
<h2>Eu sou Desenvolvedor Web</h2>
<p>Criando experiências digitais incríveis com HTML, CSS e JavaScript</p>
```

**Informações Sobre (linha ~100):**
```html
<p>Sou um desenvolvedor web apaixonado...</p>
```

**Dados de Contato (linha ~200):**
```html
<span class="info-value">seu.email@exemplo.com</span>
<span class="info-value">(11) 9 1234-5678</span>
<span class="info-value">São Paulo, Brasil</span>
```

**Seus Projetos (linha ~150):**
```html
<h3>Seu Projeto</h3>
<p>Descrição do seu projeto...</p>
```

### 3. Personalizar Cores

Edite o arquivo `style.css` e altere as variáveis no início:

```css
:root {
    --primary-color: #6366f1;      /* Cor principal */
    --secondary-color: #ec4899;    /* Cor secundária */
    --dark-bg: #0f172a;            /* Fundo escuro */
}
```

### 4. Adicionar Links Reais

Para as redes sociais (linha ~220 em `index.html`):
```html
<a href="https://linkedin.com/in/seuusuario" class="social-link">LinkedIn</a>
<a href="https://github.com/seuusuario" class="social-link">GitHub</a>
```

Para os projetos, adicione links reais:
```html
<button class="btn btn-small" onclick="window.open('https://seu-projeto.com')">Ver Projeto</button>
```

## 📱 Responsividade

O portfólio se adapta automaticamente para:
- **Desktop** (> 1200px) - Layout completo
- **Tablet** (768px - 1200px) - Layout ajustado
- **Mobile** (< 768px) - Layout otimizado para toque

## 🎨 Seções Incluídas

### 1. **Navegação (Navbar)**
- Menu sticky na parte superior
- Links suave para cada seção

### 2. **Hero Section**
- Título e subtítulo de boas-vindas
- Botões de chamada para ação
- Gradiente de fundo

### 3. **Sobre**
- Descrição pessoal
- Informações de experiência
- Avatar com animação

### 4. **Habilidades**
- 4 cards com ícones
- Hover effects

### 5. **Projetos**
- Grid de 6 projetos
- Cards com tags de tecnologia
- Efeitos ao passar o mouse

### 6. **Contato**
- Informações de contato
- Formulário funcional
- Links de redes sociais

### 7. **Footer**
- Créditos e links

## 🎯 Dicas de Personalização

### Adicionar mais projetos
Copie este código dentro de `.projects-grid`:
```html
<div class="project-card">
    <div class="project-image">
        <span>🎨</span>
    </div>
    <h3>Meu Novo Projeto</h3>
    <p>Descrição do projeto...</p>
    <div class="project-tags">
        <span class="tag">HTML</span>
        <span class="tag">CSS</span>
    </div>
    <button class="btn btn-small">Ver Projeto</button>
</div>
```

### Mudar cores do gradiente
Edite `style.css`:
```css
.hero {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Desativar animações
Comente as linhas com `animation:` no CSS

## 📊 Otimizações

- ✅ Sem dependências externas
- ✅ Sem frameworks pesados
- ✅ Carregamento rápido
- ✅ Compatível com todos os navegadores modernos

## 🚀 Próximos Passos

1. ✏️ Personalize todas as informações
2. 📸 Adicione seus próprios projetos
3. 🎨 Ajuste as cores do seu gosto
4. 📤 Faça upload para um servidor web
5. 🔗 Compartilhe seu portfólio com o mundo!

## 💡 Hospedagem Gratuita

Você pode hospedar este portfólio gratuitamente em:
- **GitHub Pages** - github.com
- **Netlify** - netlify.com
- **Vercel** - vercel.com
- **000webhost** - 000webhost.com

## 📞 Suporte

Para dúvidas sobre modificações, consulte a documentação de:
- HTML5: https://developer.mozilla.org/pt-BR/docs/Web/HTML
- CSS3: https://developer.mozilla.org/pt-BR/docs/Web/CSS
- JavaScript: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript

## 📄 Licença

Este portfólio é livre para usar e modificar como desejar.

---

**Desenvolvido com ❤️ usando HTML5, CSS3 e JavaScript**

Boa sorte com seu portfólio! 🎉
