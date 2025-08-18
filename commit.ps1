# Script de Commit Automatizado para Organization Now BR UI (Windows PowerShell)
# Uso: .\commit.ps1 "tipo: descrição do commit"

param(
    [Parameter(Mandatory=$true)]
    [string]$CommitMessage
)

Write-Host "🚀 Organization Now BR UI - Commit Automatizado" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

Write-Host "📋 Mensagem de commit: $CommitMessage" -ForegroundColor Yellow
Write-Host ""

# Verificar status do Git
Write-Host "🔍 Verificando status do Git..." -ForegroundColor Cyan
git status

Write-Host ""
Write-Host "📁 Adicionando arquivos..." -ForegroundColor Cyan

# Adicionar todos os arquivos (exceto os ignorados pelo .gitignore)
git add .

Write-Host "✅ Arquivos adicionados!" -ForegroundColor Green

# Verificar o que será commitado
Write-Host ""
Write-Host "📋 Arquivos que serão commitados:" -ForegroundColor Cyan
git status --porcelain

Write-Host ""
Write-Host "💾 Fazendo commit..." -ForegroundColor Cyan

# Fazer o commit
try {
    git commit -m $CommitMessage
    Write-Host "✅ Commit realizado com sucesso!" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "📊 Resumo do commit:" -ForegroundColor Cyan
    git log --oneline -1
    
    Write-Host ""
    Write-Host "🌐 Para enviar para o repositório remoto, execute:" -ForegroundColor Yellow
    Write-Host "   git push origin main" -ForegroundColor White
    Write-Host "   ou" -ForegroundColor White
    Write-Host "   git push origin master" -ForegroundColor White
    
} catch {
    Write-Host "❌ Erro ao fazer commit!" -ForegroundColor Red
    Write-Host "Verifique se há alterações para commitar" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 Processo concluído!" -ForegroundColor Green
