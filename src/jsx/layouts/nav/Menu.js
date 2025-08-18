export const MenuList = [
    //Dashboard
    {
        title: 'Dashboard',	
        classsChange: 'mm-collapse',		
        iconStyle: <i className="fas fa-home"/>,
        content: [
            {
                title: 'Dashboard Light',
                to: 'dashboard',					
            },
            {
                title: 'Dashboard Dark',
                to: 'dashboard-dark',                
            },
        ],
    },
    
    //Cadastros
    {
        title: 'Cadastros',	
        classsChange: 'mm-collapse',
        iconStyle: <i className="fas fa-calendar-alt"/>,
        content: [
            {
                title: 'Agendamentos',
                to: 'agendamentos'
            },
            {
                title: 'Contratos',
                to: 'contratos'
            },
            {
                title: 'Usuários',
                to: 'usuarios'
            },
            {
                title: 'Funcionários',
                to: 'funcionarios'
            },
            {
                title: 'Clientes',
                to: 'clientes'
            },
            {
                title: 'Locais',
                to: 'locais'
            },
            {
                title: 'Funções',
                to: 'funcoes'
            },
            {
                title: 'Escalas',
                to: 'escalas'
            },
            {
                title: 'Equipes',
                to: 'equipes'
            },
        ],
    },

    //Financeiro
    {
        title: 'Financeiro',	
        classsChange: 'mm-collapse',
        iconStyle: <i className="fas fa-dollar-sign"/>,
        content: [
            {
                title: 'Clientes',
                to: 'financeiro-clientes'
            },
            {
                title: 'Folha de Pagamento',
                to: 'folha-pagamento'
            },
        ],
    },
]