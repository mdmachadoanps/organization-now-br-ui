# 🚀 Sistema de Gestão de Equipes

Sistema completo para gestão de equipes, alocação de pessoal e agendamentos desenvolvido em React.

## ✨ Funcionalidades

### 📋 Cadastros Principais

- **👥 Usuários**: Gestão de usuários com perfis (admin, gestor, operador)
- **👷 Funcionários**: Cadastro completo de funcionários com dados pessoais e profissionais
- **🏢 Clientes**: Gestão de clientes (pessoa física e jurídica)
- **📍 Locais**: Cadastro de locais de trabalho com tipos e capacidades
- **🎯 Funções**: Definição de funções com níveis e responsabilidades
- **📅 Escalas**: Criação de escalas de trabalho com clientes e locais
- **👥 Equipes**: Vinculação de funcionários a escalas com funções específicas

### 🗓️ Sistema de Agendamentos

- **Calendário Interativo**: Visualização mensal com indicadores visuais
- **Gestão de Agendamentos**: CRUD completo com status e observações
- **Formulários Responsivos**: Modais para criação e edição

### 🔐 Sistema de Autenticação

- **Login Administrativo**: Acesso para gestores e administradores
- **Login de Interessados**: Portal para cadastro de novos usuários interessados
- **Perfis de Acesso**: Controle de permissões por usuário

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + React Bootstrap
- **Estilização**: CSS customizado + Bootstrap 5
- **Roteamento**: React Router DOM
- **Estado**: React Hooks (useState, useEffect)
- **Componentes**: Cards, Modais, Tabelas, Formulários
- **Ícones**: Font Awesome + Bootstrap Icons

## 🚀 Como Executar

### Pré-requisitos

- Node.js 16+ 
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre na pasta
cd organization-now-br

# Instale as dependências
npm install

# Execute o projeto
npm start
```

### Acessos

- **Sistema Principal**: `http://localhost:3000`
- **Login Administrativo**: `http://localhost:3000/login`
- **Login Interessados**: `http://localhost:3000/login-interessado`

## 📱 Estrutura do Projeto

```
src/
├── jsx/
│   ├── pages/           # Páginas principais
│   │   ├── Usuarios.js
│   │   ├── Funcionarios.js
│   │   ├── Clientes.js
│   │   ├── Locais.js
│   │   ├── Funcoes.js
│   │   ├── Escalas.js
│   │   ├── Equipes.js
│   │   ├── Agendamentos.js
│   │   └── LoginInteressado.js
│   ├── layouts/         # Layouts e navegação
│   ├── components/      # Componentes reutilizáveis
│   └── index.js         # Rotas principais
├── css/                 # Estilos customizados
├── images/              # Imagens e assets
└── App.js               # Configuração principal
```

## 🎯 Casos de Uso

### Para Gestores de Equipes

1. **Criar Escala**: Defina uma nova escala com cliente, local e responsável
2. **Montar Equipe**: Adicione funcionários à escala com funções específicas
3. **Acompanhar Status**: Monitore o progresso das escalas
4. **Gestão de Recursos**: Controle de funcionários, locais e funções

### Para Administradores

1. **Gestão de Usuários**: Crie e gerencie perfis de acesso
2. **Cadastros Base**: Mantenha funcionários, clientes e locais atualizados
3. **Configuração de Funções**: Defina responsabilidades e requisitos
4. **Relatórios**: Visualize dados organizacionais

## 🔧 Configurações

### Variáveis de Ambiente

O sistema está configurado para funcionar com dados mockados. Para integração com backend:

1. Configure as variáveis de ambiente
2. Implemente os serviços de API
3. Substitua os dados mockados por chamadas reais

### Personalização

- **Cores**: Edite os arquivos CSS em `src/css/`
- **Layout**: Modifique os componentes em `src/jsx/layouts/`
- **Funcionalidades**: Estenda as páginas em `src/jsx/pages/`

## 📊 Funcionalidades em Destaque

### 🗓️ Calendário de Agendamentos
- Visualização mensal intuitiva
- Indicadores visuais para eventos
- Navegação por cliques
- Responsivo para mobile

### 👥 Gestão de Equipes
- Agrupamento por nome de equipe
- Controle de membros e funções
- Períodos de atuação
- Status de atividades

### 📝 Formulários Inteligentes
- Validação em tempo real
- Campos condicionais
- Modais responsivos
- Feedback visual

## 🚧 Desenvolvimento

### Adicionando Novas Funcionalidades

1. **Crie a página** em `src/jsx/pages/`
2. **Adicione a rota** em `src/jsx/index.js`
3. **Atualize o menu** em `src/jsx/layouts/nav/Menu.js`
4. **Crie os estilos** em `src/css/`

### Padrões de Código

- **Componentes Funcionais** com React Hooks
- **Props destructuring** para clareza
- **Event handlers** padronizados
- **Estado local** para formulários
- **CSS modular** para estilos

## 📈 Roadmap

### Próximas Funcionalidades

- [ ] **Dashboard Analytics**: Métricas de equipes e escalas
- [ ] **Notificações**: Sistema de alertas e lembretes
- [ ] **Relatórios**: Exportação de dados em PDF/Excel
- [ ] **Mobile App**: Aplicativo nativo para equipes
- [ ] **Integração**: APIs para sistemas externos

### Melhorias Técnicas

- [ ] **Testes**: Unit e integration tests
- [ ] **PWA**: Progressive Web App
- [ ] **Offline**: Funcionamento sem internet
- [ ] **Performance**: Lazy loading e otimizações

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte:

- **Email**: suporte@empresa.com
- **Documentação**: [Wiki do Projeto]
- **Issues**: [GitHub Issues]

---

**Desenvolvido com ❤️ para otimizar a gestão de equipes e recursos humanos.**
