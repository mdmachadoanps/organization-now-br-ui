#!/bin/bash

# Script de Commit Automatizado para Organization Now BR UI
# Uso: ./commit.sh "tipo: descrição do commit"

echo "🚀 Organization Now BR UI - Commit Automatizado"
echo "================================================"

# Verificar se foi passada uma mensagem de commit
if [ -z "$1" ]; then
    echo "❌ Erro: Você deve fornecer uma mensagem de commit"
    echo "Uso: ./commit.sh \"tipo: descrição do commit\""
    echo ""
    echo "Exemplos:"
    echo "  ./commit.sh \"feat: sistema de login com JWT\""
    echo "  ./commit.sh \"fix: correção no formulário\""
    echo "  ./commit.sh \"docs: atualização do README\""
    exit 1
fi

COMMIT_MESSAGE="$1"

echo "📋 Mensagem de commit: $COMMIT_MESSAGE"
echo ""

# Verificar status do Git
echo "🔍 Verificando status do Git..."
git status

echo ""
echo "📁 Adicionando arquivos..."

# Adicionar todos os arquivos (exceto os ignorados pelo .gitignore)
git add .

echo "✅ Arquivos adicionados!"

# Verificar o que será commitado
echo ""
echo "📋 Arquivos que serão commitados:"
git status --porcelain

echo ""
echo "💾 Fazendo commit..."

# Fazer o commit
if git commit -m "$COMMIT_MESSAGE"; then
    echo "✅ Commit realizado com sucesso!"
    echo ""
    echo "📊 Resumo do commit:"
    git log --oneline -1
    
    echo ""
    echo "🌐 Para enviar para o repositório remoto, execute:"
    echo "   git push origin main"
    echo "   ou"
    echo "   git push origin master"
    
else
    echo "❌ Erro ao fazer commit!"
    echo "Verifique se há alterações para commitar"
    exit 1
fi

echo ""
echo "🎉 Processo concluído!"
