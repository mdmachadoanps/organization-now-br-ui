# 🔐 Sistema de Login - Organization Now BR

## 📋 Resumo das Alterações

O sistema de login foi completamente atualizado para funcionar com o backend Spring Boot ao invés do Firebase Authentication.

## 🚀 Funcionalidades Implementadas

### ✅ Login
- Autenticação via email e senha
- Validação de campos obrigatórios
- Integração com JWT do backend
- Redirecionamento automático após login

### ✅ Cadastro
- Formulário de cadastro integrado
- Validação de senhas
- Criação automática de conta FUNCIONARIO
- Redirecionamento após cadastro

### ✅ Segurança
- JWT Token com expiração configurável
- Interceptor para adicionar token nas requisições
- Logout automático em caso de token expirado
- Armazenamento seguro no localStorage

## 🔧 Configuração

### Backend
- **URL Base**: `http://localhost:8080/api`
- **Porta**: 8080
- **Endpoints**:
  - `POST /api/auth/login` - Login
  - `POST /api/auth/register` - Cadastro
  - `GET /api/auth/test` - Teste de conexão

### Frontend
- **Arquivo de Config**: `src/config/config.js`
- **Serviços**: `src/services/AuthService.js`
- **Redux**: Actions, Reducers e Selectors atualizados

## 📁 Estrutura de Arquivos

```
src/
├── config/
│   └── config.js              # Configurações da API
├── services/
│   ├── AuthService.js         # Serviços de autenticação
│   └── AxiosInstance.js       # Instância do Axios com interceptors
├── store/
│   ├── actions/
│   │   └── AuthActions.js     # Actions do Redux
│   ├── reducers/
│   │   └── AuthReducer.js     # Reducer de autenticação
│   └── selectors/
│       └── AuthSelectors.js   # Selectors para autenticação
└── jsx/
    ├── pages/
    │   └── Login.js           # Componente de login/cadastro
    └── components/
        └── BackendTest.js     # Componente para testar backend
```

## 🚀 Como Usar

### 1. Iniciar o Backend
```bash
cd organization-now-br
mvn spring-boot:run
```

### 2. Iniciar o Frontend
```bash
cd front/organization-now-br
npm start
```

### 3. Testar Conexão
- Acesse a página de login
- Use o componente `BackendTest` para verificar a conexão
- Verifique se o backend responde em `http://localhost:8080/api/auth/test`

## 🔑 Fluxo de Autenticação

1. **Login**:
   - Usuário digita email e senha
   - Frontend envia para `/api/auth/login`
   - Backend valida credenciais e retorna JWT
   - Frontend armazena token e redireciona para dashboard

2. **Cadastro**:
   - Usuário preenche formulário de cadastro
   - Frontend envia para `/api/auth/register`
   - Backend cria usuário e retorna JWT
   - Frontend armazena token e redireciona para dashboard

3. **Requisições Autenticadas**:
   - Axios interceptor adiciona `Authorization: Bearer {token}`
   - Backend valida JWT em cada requisição
   - Se token expirado, frontend faz logout automático

## 🐛 Troubleshooting

### Erro de CORS
- Verifique se o backend está rodando na porta 8080
- Confirme configurações CORS no `SecurityConfig.java`

### Token Inválido
- Verifique se o JWT_SECRET está configurado no backend
- Confirme se o token está sendo enviado corretamente

### Erro de Conexão
- Use o componente `BackendTest` para diagnosticar
- Verifique logs do backend
- Confirme se o PostgreSQL está rodando

## 📝 Próximos Passos

- [ ] Implementar refresh token
- [ ] Adicionar recuperação de senha
- [ ] Implementar logout em todas as páginas
- [ ] Adicionar middleware de proteção de rotas
- [ ] Implementar perfil de usuário
- [ ] Adicionar validação de força da senha

## 🔗 Links Úteis

- [Backend README](../organization-now-br/README.md)
- [Spring Boot Security](https://spring.io/projects/spring-security)
- [JWT.io](https://jwt.io/)
- [Axios Interceptors](https://axios-http.com/docs/interceptors)

