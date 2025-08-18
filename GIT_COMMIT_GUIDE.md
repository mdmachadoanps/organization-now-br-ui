# 🚀 Guia para Commitar o Projeto no Git

## 📋 Pré-requisitos

- Git instalado no seu computador
- Acesso ao repositório remoto (se existir)
- Terminal/Command Prompt aberto

## 🔧 Configuração Inicial (Primeira vez)

### 1. Navegar para o projeto
```bash
cd front/organization-now-br-ui
```

### 2. Inicializar Git (se não existir)
```bash
git init
```

### 3. Configurar usuário (se não configurado)
```bash
git config user.name "Seu Nome"
git config user.email "seu.email@exemplo.com"
```

### 4. Adicionar repositório remoto (se existir)
```bash
git remote add origin <URL_DO_REPOSITORIO>
```

## 📁 Estrutura do Projeto

```
organization-now-br-ui/
├── src/                    # Código fonte
├── public/                 # Arquivos públicos
├── package.json            # Dependências
├── README.md              # Documentação
├── .gitignore             # Arquivos ignorados
└── node_modules/          # Dependências (não commitar)
```

## 🚫 Arquivos que NÃO devem ser commitados

### Criar/editar .gitignore
```bash
# Dependências
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Build
build/
dist/
.next/

# Ambiente
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
*.log

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/

# nyc test coverage
.nyc_output

# Dependency directories
jspm_packages/

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

## 🔄 Processo de Commit

### 1. Verificar status atual
```bash
git status
```

### 2. Adicionar arquivos para commit
```bash
# Adicionar todos os arquivos (exceto os ignorados)
git add .

# OU adicionar arquivos específicos
git add src/
git add package.json
git add README.md
```

### 3. Verificar o que será commitado
```bash
git status
git diff --cached
```

### 4. Fazer o commit
```bash
git commit -m "feat: implementação inicial do sistema de login

- Sistema de autenticação com JWT
- Integração com backend Spring Boot
- Componentes React para login e cadastro
- Redux para gerenciamento de estado
- Validação de formulários
- Sistema de rotas protegidas"
```

### 5. Enviar para repositório remoto (se existir)
```bash
git push origin main
# ou
git push origin master
```

## 📝 Padrões de Commit

### Estrutura
```
tipo: descrição curta

descrição detalhada (opcional)

- item 1
- item 2
```

### Tipos de commit
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação de código
- `refactor:` - Refatoração
- `test:` - Testes
- `chore:` - Tarefas de manutenção

### Exemplos
```bash
git commit -m "feat: sistema de login com JWT"
git commit -m "fix: correção no formulário de cadastro"
git commit -m "docs: atualização do README"
git commit -m "refactor: reorganização dos componentes"
```

## 🔍 Comandos Úteis

### Ver histórico
```bash
git log --oneline
git log --graph --oneline --all
```

### Ver diferenças
```bash
git diff
git diff HEAD~1
```

### Desfazer alterações
```bash
git checkout -- <arquivo>
git reset HEAD <arquivo>
```

### Ver branches
```bash
git branch
git branch -a
```

## 🚨 Solução de Problemas

### Erro de autenticação
```bash
# Configurar credenciais
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
```

### Conflito de merge
```bash
# Ver conflitos
git status

# Resolver conflitos manualmente
# Depois adicionar e commitar
git add .
git commit -m "resolve: conflitos de merge"
```

### Push rejeitado
```bash
# Fazer pull primeiro
git pull origin main
# Resolver conflitos se houver
git push origin main
```

## 📋 Checklist de Commit

- [ ] Verificar status do Git
- [ ] Criar/atualizar .gitignore
- [ ] Adicionar arquivos necessários
- [ ] Verificar o que será commitado
- [ ] Fazer commit com mensagem descritiva
- [ ] Enviar para repositório remoto
- [ ] Verificar se foi enviado com sucesso

## 🎯 Próximos Passos

1. **Configurar .gitignore** para não commitar arquivos desnecessários
2. **Fazer primeiro commit** com a estrutura atual
3. **Configurar repositório remoto** se necessário
4. **Estabelecer padrões** de commit para o projeto
5. **Documentar processo** para a equipe

## 🔗 Recursos Úteis

- [Git Documentation](https://git-scm.com/doc)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Guides](https://guides.github.com/)
