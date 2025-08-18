import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Alert } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import MapaRota from "../components/MapaRota";
import { nanoid } from 'nanoid';
import swal from "sweetalert";
import "../../css/agendamentos.css";

const Agendamentos = () => {
  const [agendamentos, setAgendamentos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showMapaModal, setShowMapaModal] = useState(false);
  const [selectedAgendamento, setSelectedAgendamento] = useState(null);
  const [editContentId, setEditContentId] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const [formData, setFormData] = useState({
    clienteId: "",
    servico: "",
    data: "",
    horario: "",
    equipe: "",
    observacoes: "",
    status: "pendente"
  });

  const [editFormData, setEditFormData] = useState({
    clienteId: "",
    servico: "",
    data: "",
    horario: "",
    equipe: "",
    observacoes: "",
    status: "pendente"
  });

  // Mock data para clientes
  const clientes = [
    {
      id: 1,
      nome: "João Silva",
      email: "joao@email.com",
      telefone: "(11) 99999-9999",
      endereco: {
        logradouro: "Rua das Flores",
        numero: "123",
        complemento: "Apto 45",
        bairro: "Centro",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01234-567",
        coordenadas: { lat: -23.5505, lng: -46.6333 }
      }
    },
    {
      id: 2,
      nome: "Maria Santos",
      email: "maria@email.com",
      telefone: "(11) 88888-8888",
      endereco: {
        logradouro: "Avenida Paulista",
        numero: "1000",
        complemento: "Sala 200",
        bairro: "Bela Vista",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01310-100",
        coordenadas: { lat: -23.5631, lng: -46.6544 }
      }
    },
    {
      id: 3,
      nome: "Pedro Costa",
      email: "pedro@email.com",
      telefone: "(11) 77777-7777",
      endereco: {
        logradouro: "Rua Augusta",
        numero: "500",
        complemento: "",
        bairro: "Consolação",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01412-000",
        coordenadas: { lat: -23.5489, lng: -46.6388 }
      }
    },
    {
      id: 4,
      nome: "Ana Oliveira",
      email: "ana@email.com",
      telefone: "(11) 66666-6666",
      endereco: {
        logradouro: "Rua Oscar Freire",
        numero: "200",
        complemento: "Loja 15",
        bairro: "Jardins",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01426-000",
        coordenadas: { lat: -23.5670, lng: -46.6680 }
      }
    },
    {
      id: 5,
      nome: "Carlos Mendes",
      email: "carlos@email.com",
      telefone: "(11) 55555-5555",
      endereco: {
        logradouro: "Alameda Santos",
        numero: "800",
        complemento: "Andar 10",
        bairro: "Jardins",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01418-000",
        coordenadas: { lat: -23.5680, lng: -46.6640 }
      }
    }
  ];

  // Mock data para equipes
  const equipes = [
    { id: 1, nome: "Equipe A - Manhã", membros: "João, Maria, Pedro" },
    { id: 2, nome: "Equipe B - Tarde", membros: "Ana, Carlos, Sofia" },
    { id: 3, nome: "Equipe C - Noite", membros: "Lucas, Beatriz, Rafael" },
    { id: 4, nome: "Equipe D - Plantão", membros: "Fernanda, Roberto, Juliana" }
  ];

  // Mock data para agendamentos
  useEffect(() => {
    const mockAgendamentos = [
      {
        id: 1,
        clienteId: 1,
        servico: "Consulta",
        data: "2024-01-15",
        horario: "14:00",
        equipe: "Equipe B - Tarde",
        observacoes: "Primeira consulta",
        status: "confirmado",
        dataCriacao: "2024-01-10T10:00:00.000Z",
        dataConfirmacao: "2024-01-10T11:00:00.000Z",
        tokenConfirmacao: "abc123def456"
      },
      {
        id: 2,
        clienteId: 2,
        servico: "Avaliação",
        data: "2024-01-16",
        horario: "10:00",
        equipe: "Equipe A - Manhã",
        observacoes: "Avaliação inicial",
        status: "pendente",
        dataCriacao: "2024-01-10T14:00:00.000Z",
        tokenConfirmacao: "ghi789jkl012"
      },
      {
        id: 3,
        clienteId: 3,
        servico: "Retorno",
        data: "2024-01-17",
        horario: "16:00",
        equipe: "Equipe B - Tarde",
        observacoes: "Retorno de consulta",
        status: "confirmado",
        dataCriacao: "2024-01-10T09:00:00.000Z",
        dataConfirmacao: "2024-01-10T10:00:00.000Z",
        tokenConfirmacao: "mno345pqr678"
      },
      {
        id: 4,
        clienteId: 4,
        servico: "Exame",
        data: "2024-01-15",
        horario: "09:00",
        equipe: "Equipe A - Manhã",
        observacoes: "Exame de rotina",
        status: "cancelado",
        dataCriacao: "2024-01-10T08:00:00.000Z",
        dataCancelamento: "2024-01-10T15:00:00.000Z",
        tokenConfirmacao: "stu901vwx234"
      },
      {
        id: 5,
        clienteId: 5,
        servico: "Procedimento",
        data: "2024-01-18",
        horario: "15:00",
        equipe: "Equipe C - Noite",
        observacoes: "Procedimento cirúrgico",
        status: "pendente",
        dataCriacao: "2024-01-10T16:00:00.000Z",
        tokenConfirmacao: "yza567bcd890"
      }
    ];
    setAgendamentos(mockAgendamentos);
    
    // Inicializar o calendário com a data atual
    const now = new Date();
    setCurrentDate(now);
    setCurrentMonth(now.getMonth());
    setCurrentYear(now.getFullYear());
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validação
    let error = false;
    let errorMsg = '';
    
    if (formData.clienteId === "") {
      error = true;
      errorMsg = 'Por favor, selecione um cliente';
    } else if (formData.servico === "") {
      error = true;
      errorMsg = 'Por favor, selecione um serviço';
    } else if (formData.data === "") {
      error = true;
      errorMsg = 'Por favor, selecione uma data';
    } else if (formData.horario === "") {
      error = true;
      errorMsg = 'Por favor, selecione um horário';
    } else if (formData.equipe === "") {
      error = true;
      errorMsg = 'Por favor, selecione uma equipe';
    }

    if (!error) {
    const newAgendamento = {
        id: nanoid(),
      ...formData,
        status: "pendente", // Sempre inicia como pendente
        dataCriacao: new Date().toISOString(),
        tokenConfirmacao: generateTokenConfirmacao()
    };
      
    setAgendamentos(prev => [...prev, newAgendamento]);
      
      // Enviar notificações
      enviarNotificacoes(newAgendamento);
      
    setFormData({
      clienteId: "",
      servico: "",
      data: "",
      horario: "",
      equipe: "",
        observacoes: "",
        status: "pendente"
    });
    setShowModal(false);
      swal('Sucesso!', 'Agendamento criado e notificação enviada! Aguardando confirmação do cliente.', "success");
    } else {
      swal('Erro!', errorMsg, "error");
    }
  };

  // Gerar token único para confirmação
  const generateTokenConfirmacao = () => {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  };

  // Enviar notificações por e-mail e SMS
  const enviarNotificacoes = (agendamento) => {
    const cliente = getClienteById(agendamento.clienteId);
    
    // Enviar e-mail
    enviarEmailConfirmacao(cliente, agendamento);
    
    // Enviar SMS
    enviarSMSConfirmacao(cliente, agendamento);
  };

  // Enviar e-mail de confirmação
  const enviarEmailConfirmacao = (cliente, agendamento) => {
    const linkConfirmacao = `${window.location.origin}/confirmar-agendamento/${agendamento.tokenConfirmacao}`;
    const linkCancelamento = `${window.location.origin}/cancelar-agendamento/${agendamento.tokenConfirmacao}`;
    
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #E23428; color: white; padding: 20px; text-align: center;">
          <h2>Confirmação de Agendamento</h2>
        </div>
        
        <div style="padding: 20px; background-color: #f9f9f9;">
          <h3>Olá ${cliente.nome}!</h3>
          
          <p>Você tem um agendamento pendente de confirmação:</p>
          
          <div style="background-color: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <p><strong>Serviço:</strong> ${agendamento.servico}</p>
            <p><strong>Data:</strong> ${formatDate(agendamento.data)}</p>
            <p><strong>Horário:</strong> ${agendamento.horario}</p>
            <p><strong>Equipe:</strong> ${agendamento.equipe}</p>
            ${agendamento.observacoes ? `<p><strong>Observações:</strong> ${agendamento.observacoes}</p>` : ''}
          </div>
          
          <p>Por favor, confirme ou cancele este agendamento:</p>
          
          <div style="text-align: center; margin: 20px 0;">
            <a href="${linkConfirmacao}" 
               style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-right: 10px; display: inline-block;">
              ✅ Confirmar Agendamento
            </a>
            
            <a href="${linkCancelamento}" 
               style="background-color: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              ❌ Cancelar Agendamento
            </a>
          </div>
          
          <p style="font-size: 12px; color: #666;">
            Se os botões não funcionarem, copie e cole estes links no seu navegador:<br>
            Confirmar: ${linkConfirmacao}<br>
            Cancelar: ${linkCancelamento}
          </p>
        </div>
        
        <div style="background-color: #135846; color: white; padding: 15px; text-align: center; font-size: 12px;">
          <p>Organization Now BR - Sistema de Agendamentos</p>
        </div>
      </div>
    `;

    // Simular envio de e-mail (em produção, integrar com serviço de e-mail)
    console.log('E-mail enviado para:', cliente.email);
    console.log('Conteúdo do e-mail:', emailContent);
    
    // Aqui você integraria com um serviço real como SendGrid, Mailgun, etc.
    // Por enquanto, vamos simular o envio
    swal({
      title: "E-mail Enviado!",
      text: `E-mail de confirmação enviado para ${cliente.email}`,
      icon: "success",
      buttons: false,
      timer: 3000
    });
  };

  // Enviar SMS de confirmação
  const enviarSMSConfirmacao = (cliente, agendamento) => {
    const mensagemSMS = `Olá ${cliente.nome}! Você tem um agendamento pendente para ${formatDate(agendamento.data)} às ${agendamento.horario}. Confirme respondendo SIM ou CANC para cancelar.`;
    
    // Simular envio de SMS (em produção, integrar com serviço de SMS)
    console.log('SMS enviado para:', cliente.telefone);
    console.log('Mensagem SMS:', mensagemSMS);
    
    // Aqui você integraria com um serviço real como Twilio, AWS SNS, etc.
    // Por enquanto, vamos simular o envio
    swal({
      title: "SMS Enviado!",
      text: `SMS de confirmação enviado para ${cliente.telefone}`,
      icon: "success",
      buttons: false,
      timer: 3000
    });
  };

  // Função para confirmar agendamento (seria chamada via link do e-mail)
  const confirmarAgendamento = (tokenConfirmacao) => {
    const agendamento = agendamentos.find(ag => ag.tokenConfirmacao === tokenConfirmacao);
    
    if (agendamento) {
      const agendamentosAtualizados = agendamentos.map(ag => 
        ag.id === agendamento.id 
          ? { ...ag, status: "confirmado", dataConfirmacao: new Date().toISOString() }
          : ag
      );
      
      setAgendamentos(agendamentosAtualizados);
      
      // Enviar e-mail de confirmação
      const cliente = getClienteById(agendamento.clienteId);
      enviarEmailConfirmado(cliente, agendamento);
      
      swal('Sucesso!', 'Agendamento confirmado com sucesso!', "success");
      return true;
    }
    
    return false;
  };

  // Função para cancelar agendamento (seria chamada via link do e-mail)
  const cancelarAgendamento = (tokenConfirmacao) => {
    const agendamento = agendamentos.find(ag => ag.tokenConfirmacao === tokenConfirmacao);
    
    if (agendamento) {
      const agendamentosAtualizados = agendamentos.map(ag => 
        ag.id === agendamento.id 
          ? { ...ag, status: "cancelado", dataCancelamento: new Date().toISOString() }
          : ag
      );
      
      setAgendamentos(agendamentosAtualizados);
      
      // Enviar e-mail de cancelamento
      const cliente = getClienteById(agendamento.clienteId);
      enviarEmailCancelado(cliente, agendamento);
      
      swal('Informação', 'Agendamento cancelado com sucesso!', "info");
      return true;
    }
    
    return false;
  };

  // Enviar e-mail de confirmação
  const enviarEmailConfirmado = (cliente, agendamento) => {
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #28a745; color: white; padding: 20px; text-align: center;">
          <h2>Agendamento Confirmado!</h2>
        </div>
        
        <div style="padding: 20px; background-color: #f9f9f9;">
          <h3>Olá ${cliente.nome}!</h3>
          
          <p>Seu agendamento foi confirmado com sucesso:</p>
          
          <div style="background-color: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <p><strong>Serviço:</strong> ${agendamento.servico}</p>
            <p><strong>Data:</strong> ${formatDate(agendamento.data)}</p>
            <p><strong>Horário:</strong> ${agendamento.horario}</p>
            <p><strong>Equipe:</strong> ${agendamento.equipe}</p>
            ${agendamento.observacoes ? `<p><strong>Observações:</strong> ${agendamento.observacoes}</p>` : ''}
          </div>
          
          <p style="color: #28a745; font-weight: bold;">✅ Agendamento confirmado e agendado!</p>
          
          <p>Lembre-se de chegar com 10 minutos de antecedência.</p>
          
          <p>Em caso de dúvidas, entre em contato conosco.</p>
        </div>
        
        <div style="background-color: #135846; color: white; padding: 15px; text-align: center; font-size: 12px;">
          <p>Organization Now BR - Sistema de Agendamentos</p>
        </div>
      </div>
    `;

    console.log('E-mail de confirmação enviado para:', cliente.email);
  };

  // Enviar e-mail de cancelamento
  const enviarEmailCancelado = (cliente, agendamento) => {
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #dc3545; color: white; padding: 20px; text-align: center;">
          <h2>Agendamento Cancelado</h2>
        </div>
        
        <div style="padding: 20px; background-color: #f9f9f9;">
          <h3>Olá ${cliente.nome}!</h3>
          
          <p>Seu agendamento foi cancelado conforme solicitado:</p>
          
          <div style="background-color: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <p><strong>Serviço:</strong> ${agendamento.servico}</p>
            <p><strong>Data:</strong> ${formatDate(agendamento.data)}</p>
            <p><strong>Horário:</strong> ${agendamento.horario}</p>
            <p><strong>Equipe:</strong> ${agendamento.equipe}</p>
          </div>
          
          <p style="color: #dc3545; font-weight: bold;">❌ Agendamento cancelado com sucesso!</p>
          
          <p>Para fazer um novo agendamento, acesse nosso sistema.</p>
          
          <p>Obrigado por nos informar!</p>
        </div>
        
        <div style="background-color: #135846; color: white; padding: 15px; text-align: center; font-size: 12px;">
          <p>Organization Now BR - Sistema de Agendamentos</p>
        </div>
      </div>
    `;

    console.log('E-mail de cancelamento enviado para:', cliente.email);
  };

  const handleEditClick = (event, agendamento) => {
    event.preventDefault();
    setEditContentId(agendamento.id);
    const formValues = {
      clienteId: agendamento.clienteId,
      servico: agendamento.servico,
      data: agendamento.data,
      horario: agendamento.horario,
      equipe: agendamento.equipe,
      observacoes: agendamento.observacoes,
      status: agendamento.status
    };
    setEditFormData(formValues);
  };

  const handleEditFormSubmit = (event) => {
    event.preventDefault();
    
    // Validação
    let error = false;
    let errorMsg = '';
    
    if (editFormData.clienteId === "") {
      error = true;
      errorMsg = 'Por favor, selecione um cliente';
    } else if (editFormData.servico === "") {
      error = true;
      errorMsg = 'Por favor, selecione um serviço';
    } else if (editFormData.data === "") {
      error = true;
      errorMsg = 'Por favor, selecione uma data';
    } else if (editFormData.horario === "") {
      error = true;
      errorMsg = 'Por favor, selecione um horário';
    } else if (editFormData.equipe === "") {
      error = true;
      errorMsg = 'Por favor, selecione uma equipe';
    }

    if (!error) {
      const editedAgendamento = {
        id: editContentId,
        ...editFormData
      };
      
      const newAgendamentos = [...agendamentos];
      const index = agendamentos.findIndex((agendamento) => agendamento.id === editContentId);
      newAgendamentos[index] = editedAgendamento;
      setAgendamentos(newAgendamentos);
      setEditContentId(null);
      swal('Sucesso!', 'Agendamento atualizado com sucesso!', "success");
    } else {
      swal('Erro!', errorMsg, "error");
    }
  };

  const handleCancelClick = () => {
    setEditContentId(null);
  };

  const handleDeleteClick = (agendamentoId) => {
    swal({
      title: "Tem certeza?",
      text: "Esta ação não pode ser desfeita!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        const newAgendamentos = agendamentos.filter((agendamento) => agendamento.id !== agendamentoId);
        setAgendamentos(newAgendamentos);
        swal('Sucesso!', 'Agendamento excluído com sucesso!', "success");
      }
    });
  };

  const getStatusBadge = (status) => {
    const variants = {
      confirmado: "success",
      pendente: "warning",
      cancelado: "danger"
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  const getClienteById = (clienteId) => {
    return clientes.find(cliente => cliente.id === clienteId);
  };

  const handleAgendamentoClick = (agendamento) => {
    setSelectedAgendamento(agendamento);
    setShowMapaModal(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  // Funções para estatísticas
  const getTotalAgendamentos = () => agendamentos.length;
  
  const getAgendamentosPorStatus = (status) => {
    return agendamentos.filter(ag => ag.status === status).length;
  };
  
  const getProximosAgendamentos = () => {
    const hoje = new Date();
    const proximos = agendamentos
      .filter(ag => new Date(ag.data) >= hoje)
      .sort((a, b) => new Date(a.data) - new Date(b.data))
      .slice(0, 3);
    return proximos;
  };

  const getAgendamentosHoje = () => {
    const hoje = new Date().toISOString().split('T')[0];
    return agendamentos.filter(ag => ag.data === hoje);
  };

  const getAgendamentosPendentes = () => {
    return agendamentos.filter(ag => ag.status === 'pendente');
  };

  const getAgendamentosConfirmados = () => {
    return agendamentos.filter(ag => ag.status === 'confirmado');
  };

  const getAgendamentosCancelados = () => {
    return agendamentos.filter(ag => ag.status === 'cancelado');
  };

  // Funções para o calendário
  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const getAgendamentosForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return agendamentos.filter(agendamento => agendamento.data === dateStr);
  };

  const handleMonthChange = (direction) => {
    if (direction === 'next') {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    } else {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    }
  };

  const handleDateClick = (day) => {
    const selectedDate = new Date(currentYear, currentMonth, day);
    setCurrentDate(selectedDate);
    setFormData(prev => ({
      ...prev,
      data: selectedDate.toISOString().split('T')[0]
    }));
    setShowModal(true);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const monthNames = [
      "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
      "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    return (
      <div className="calendar-container">
        <div className="calendar-nav">
          <Button variant="outline-secondary" onClick={() => handleMonthChange('prev')}>
            <i className="fas fa-chevron-left"></i>
          </Button>
          <h4 className="calendar-title">
            {monthNames[currentMonth]} {currentYear}
          </h4>
          <Button variant="outline-secondary" onClick={() => handleMonthChange('next')}>
            <i className="fas fa-chevron-right"></i>
          </Button>
        </div>
        <div className="calendar-body">
          <Table className="calendar-table">
            <thead>
              <tr>
                <th className="text-center calendar-weekday">Dom</th>
                <th className="text-center calendar-weekday">Seg</th>
                <th className="text-center calendar-weekday">Ter</th>
                <th className="text-center calendar-weekday">Qua</th>
                <th className="text-center calendar-weekday">Qui</th>
                <th className="text-center calendar-weekday">Sex</th>
                <th className="text-center calendar-weekday">Sáb</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }, (_, weekIndex) => (
                <tr key={weekIndex}>
                  {Array.from({ length: 7 }, (_, dayIndex) => {
                    const dayNumber = weekIndex * 7 + dayIndex - firstDay + 1;
                    const isValidDay = dayNumber > 0 && dayNumber <= daysInMonth;
                    
                    if (!isValidDay) {
                      return <td key={dayIndex} className="calendar-day empty"></td>;
                    }
                    
                    const date = new Date(currentYear, currentMonth, dayNumber);
                    const agendamentosDoDia = getAgendamentosForDate(date);
                    const isToday = date.toDateString() === new Date().toDateString();
                    const isSelected = date.toDateString() === currentDate.toDateString();
                    
                    return (
                      <td
                        key={dayIndex}
                        className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleDateClick(dayNumber)}
                      >
                        <div className="day-number">{dayNumber}</div>
                        {agendamentosDoDia.length > 0 && (
                          <div className="agendamentos-count">
                            <Badge bg="primary">{agendamentosDoDia.length}</Badge>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    );
  };

  // Reenviar notificação
  const reenviarNotificacao = (agendamento) => {
    if (agendamento.status === 'pendente') {
      enviarNotificacoes(agendamento);
      swal('Sucesso!', 'Notificação reenviada com sucesso!', "success");
    } else {
      swal('Informação', 'Apenas agendamentos pendentes podem receber notificações.', "info");
    }
  };

  // Função para mostrar detalhes da notificação
  const getNotificacaoInfo = (agendamento) => {
    if (agendamento.status === 'pendente') {
      return (
        <div>
          <Badge bg="warning" className="mb-1">Aguardando Confirmação</Badge>
          <br />
          <small className="text-muted">
            Criado em: {new Date(agendamento.dataCriacao).toLocaleDateString('pt-BR')}
          </small>
        </div>
      );
    } else if (agendamento.status === 'confirmado') {
      return (
        <div>
          <Badge bg="success" className="mb-1">Confirmado</Badge>
          <br />
          <small className="text-muted">
            Confirmado em: {new Date(agendamento.dataConfirmacao).toLocaleDateString('pt-BR')}
          </small>
        </div>
      );
    } else {
      return (
        <div>
          <Badge bg="danger" className="mb-1">Cancelado</Badge>
          <br />
          <small className="text-muted">
            Cancelado em: {new Date(agendamento.dataCancelamento).toLocaleDateString('pt-BR')}
          </small>
        </div>
      );
    }
  };

  return (
    <>
      <PageTitle
        activeMenu="Agendamentos"
        motherMenu="Cadastros"
        pageContent="Sistema de Agendamentos"
      />
      
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Gestão de Agendamentos</h1>
              <Button variant="primary" onClick={() => setShowModal(true)}>
                <i className="fas fa-plus me-2"></i>Novo Agendamento
              </Button>
      </div>

      {/* Calendário */}
      <div className="row mb-4">
        <div className="col-12">
          <Card>
            <Card.Header>
              <h4 className="card-title mb-0">
                <i className="fas fa-calendar-alt me-2"></i>
                Calendário de Agendamentos
              </h4>
            </Card.Header>
            <Card.Body>
              {renderCalendar()}
            </Card.Body>
          </Card>
        </div>
                </div>
                
      {/* Dashboard de Estatísticas */}
      <div className="row mb-4">
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-primary">
                  <i className="fas fa-calendar-check text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getTotalAgendamentos()}</span>
                  </h3>
                  <p className="mb-0">Total de Agendamentos</p>
                </div>
              </div>
            </div>
          </div>
                  </div>
                  
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-warning">
                  <i className="fas fa-clock text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getAgendamentosPendentes().length}</span>
                  </h3>
                  <p className="mb-0">Aguardando Confirmação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-success">
                  <i className="fas fa-check-circle text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getAgendamentosConfirmados().length}</span>
                  </h3>
                  <p className="mb-0">Confirmados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-info">
                  <i className="fas fa-calendar-day text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getAgendamentosHoje().length}</span>
                  </h3>
                  <p className="mb-0">Agendamentos Hoje</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Próximos Agendamentos */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">
                <i className="fas fa-calendar-alt me-2"></i>
                Próximos Agendamentos
              </h4>
            </div>
            <div className="card-body">
              {getProximosAgendamentos().length > 0 ? (
                <div className="row">
                  {getProximosAgendamentos().map((agendamento) => {
                                  const cliente = getClienteById(agendamento.clienteId);
                                  return (
                      <div key={agendamento.id} className="col-md-4 mb-3">
                        <div className="card border-left-primary h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <h6 className="card-title mb-1">{cliente?.nome}</h6>
                                <p className="text-muted mb-1">{agendamento.servico}</p>
                                <p className="text-muted mb-1">
                                  <i className="fas fa-calendar me-1"></i>
                                  {formatDate(agendamento.data)}
                                </p>
                                <p className="text-muted mb-1">
                                  <i className="fas fa-clock me-1"></i>
                                  {agendamento.horario}
                                </p>
                                <p className="text-muted mb-0">
                                  <i className="fas fa-users me-1"></i>
                                  {agendamento.equipe}
                                </p>
                              </div>
                              <div className="text-end">
                                {getStatusBadge(agendamento.status)}
                              </div>
                            </div>
                          </div>
                        </div>
                                    </div>
                                  );
                                })}
                                  </div>
              ) : (
                <Alert variant="info">
                  <i className="fas fa-info-circle me-2"></i>
                  Nenhum agendamento futuro encontrado.
                </Alert>
                                )}
                              </div>
                      </div>
                  </div>
        </div>
        
      {/* Agendamentos Pendentes de Confirmação */}
      {getAgendamentosPendentes().length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-warning">
              <div className="card-header bg-warning text-white">
                <h4 className="card-title mb-0">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  Agendamentos Pendentes de Confirmação ({getAgendamentosPendentes().length})
                </h4>
              </div>
              <div className="card-body">
                <div className="row">
                  {getAgendamentosPendentes().map((agendamento) => {
                        const cliente = getClienteById(agendamento.clienteId);
                        return (
                      <div key={agendamento.id} className="col-md-6 col-lg-4 mb-3">
                        <div className="card h-100 border-warning">
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                              <h6 className="card-title mb-0">{cliente?.nome}</h6>
                              <Badge bg="warning">Pendente</Badge>
                            </div>
                            <p className="text-muted mb-1">{agendamento.servico}</p>
                            <p className="text-muted mb-1">
                              <i className="fas fa-calendar me-1"></i>
                              {formatDate(agendamento.data)}
                            </p>
                            <p className="text-muted mb-1">
                              <i className="fas fa-clock me-1"></i>
                              {agendamento.horario}
                            </p>
                            <p className="text-muted mb-2">
                              <i className="fas fa-users me-1"></i>
                              {agendamento.equipe}
                            </p>
                            <div className="d-flex justify-content-between align-items-center">
                              <small className="text-muted">
                                Criado em: {new Date(agendamento.dataCriacao).toLocaleDateString('pt-BR')}
                              </small>
                              <div className="btn-group">
                              <Button
                                  variant="outline-success"
                                size="sm"
                                  onClick={() => confirmarAgendamento(agendamento.tokenConfirmacao)}
                                  title="Confirmar"
                                >
                                  <i className="fas fa-check"></i>
                                </Button>
                                <Button
                                  variant="outline-danger"
                                  size="sm"
                                  onClick={() => cancelarAgendamento(agendamento.tokenConfirmacao)}
                                  title="Cancelar"
                                >
                                  <i className="fas fa-times"></i>
                                </Button>
                                <Button
                                  variant="outline-warning"
                                  size="sm"
                                  onClick={() => reenviarNotificacao(agendamento)}
                                  title="Reenviar Notificação"
                                >
                                  <i className="fas fa-redo"></i>
                              </Button>
                              </div>
                            </div>
                          </div>
                            </div>
                          </div>
                        );
                  })}
        </div>
      </div>
            </div>
          </div>
        </div>
      )}

      <div className="col-12">
      {/* Modal para novo agendamento */}
        <Modal className="modal fade" show={showModal} onHide={() => setShowModal(false)} size="lg">
          <div className="" role="document">
            <div className="">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h4 className="modal-title fs-20">Novo Agendamento</h4>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)} data-dismiss="modal">
                    <span></span>
                  </button>
                </div>
                <div className="modal-body">
                  <i className="flaticon-cancel-12 close" data-dismiss="modal"></i>
                  <div className="add-contact-box">
                    <div className="add-contact-content">
            <Row>
              <Col md={12}>
                          <div className="form-group mb-3">
                            <label className="text-black font-w500">Cliente *</label>
                            <div className="contact-name">
                  <Form.Select
                    name="clienteId"
                    value={formData.clienteId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione um cliente</option>
                    {clientes.map(cliente => (
                      <option key={cliente.id} value={cliente.id}>
                                    {cliente.nome} - {cliente.email}
                      </option>
                    ))}
                  </Form.Select>
                            </div>
                          </div>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                          <div className="form-group mb-3">
                            <label className="text-black font-w500">Serviço *</label>
                            <div className="contact-name">
                  <Form.Select
                    name="servico"
                    value={formData.servico}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="Consulta">Consulta</option>
                    <option value="Avaliação">Avaliação</option>
                    <option value="Retorno">Retorno</option>
                    <option value="Exame">Exame</option>
                    <option value="Procedimento">Procedimento</option>
                  </Form.Select>
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="form-group mb-3">
                            <label className="text-black font-w500">Status *</label>
                            <div className="contact-name">
                              <Form.Select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                required
                              >
                                <option value="pendente">Pendente</option>
                                <option value="confirmado">Confirmado</option>
                                <option value="cancelado">Cancelado</option>
                              </Form.Select>
                            </div>
                          </div>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                          <div className="form-group mb-3">
                            <label className="text-black font-w500">Data *</label>
                            <div className="contact-name">
                  <Form.Control
                    type="date"
                    name="data"
                    value={formData.data}
                    onChange={handleInputChange}
                    required
                  />
                            </div>
                          </div>
              </Col>
              <Col md={6}>
                          <div className="form-group mb-3">
                            <label className="text-black font-w500">Horário *</label>
                            <div className="contact-name">
                  <Form.Select
                    name="horario"
                    value={formData.horario}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione um horário</option>
                    <option value="08:00">08:00</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                  </Form.Select>
                            </div>
                          </div>
              </Col>
            </Row>

                      <div className="form-group mb-3">
                        <label className="text-black font-w500">Equipe Responsável *</label>
                        <div className="contact-name">
                  <Form.Select
                    name="equipe"
                    value={formData.equipe}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione uma equipe</option>
                    {equipes.map(equipe => (
                      <option key={equipe.id} value={equipe.nome}>
                        {equipe.nome} - {equipe.membros}
                      </option>
                    ))}
                  </Form.Select>
                        </div>
                      </div>
            
                      <div className="form-group mb-3">
                        <label className="text-black font-w500">Observações</label>
                        <div className="contact-name">
              <Form.Control
                as="textarea"
                rows={3}
                name="observacoes"
                value={formData.observacoes}
                onChange={handleInputChange}
                placeholder="Informações adicionais sobre o agendamento..."
              />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-primary">Adicionar</button>   
                  <button type="button" onClick={() => setShowModal(false)} className="btn btn-danger">
                    <i className="flaticon-delete-1"></i> Cancelar
                  </button>      
                </div>
              </form>
            </div>
          </div>
        </Modal>

        {/* Tabela de Agendamentos */}
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h4 className="card-title">Lista de Agendamentos</h4>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              <i className="fas fa-plus me-2"></i>Novo Agendamento
            </Button>
          </div>
          <div className="card-body">
            <div className="w-100 table-responsive">
              <div id="example_wrapper" className="dataTables_wrapper">
                <form onSubmit={handleEditFormSubmit}>
                  <Table id="example" className="display w-100 dataTable">
                    <thead>
                      <tr>
                        <th>Cliente</th>
                        <th>Serviço</th>
                        <th>Data</th>
                        <th>Horário</th>
                        <th>Equipe</th>
                        <th>Status</th>
                        <th>Notificação</th>
                        <th>Observações</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agendamentos.map((agendamento, index) => (
                        <tr key={index}>
                          {editContentId === agendamento.id ? (
                            // Modo de edição
                            <>
                              <td>
                                <Form.Select
                                  name="clienteId"
                                  value={editFormData.clienteId}
                                  onChange={handleEditFormChange}
                                  required
                                >
                                  {clientes.map(cliente => (
                                    <option key={cliente.id} value={cliente.id}>
                                      {cliente.nome}
                                    </option>
                                  ))}
                                </Form.Select>
                              </td>
                              <td>
                                <Form.Select
                                  name="servico"
                                  value={editFormData.servico}
                                  onChange={handleEditFormChange}
                                  required
                                >
                                  <option value="Consulta">Consulta</option>
                                  <option value="Avaliação">Avaliação</option>
                                  <option value="Retorno">Retorno</option>
                                  <option value="Exame">Exame</option>
                                  <option value="Procedimento">Procedimento</option>
                                </Form.Select>
                              </td>
                              <td>
                                <Form.Control
                                  type="date"
                                  name="data"
                                  value={editFormData.data}
                                  onChange={handleEditFormChange}
                                  required
                                />
                              </td>
                              <td>
                                <Form.Select
                                  name="horario"
                                  value={editFormData.horario}
                                  onChange={handleEditFormChange}
                                  required
                                >
                                  <option value="08:00">08:00</option>
                                  <option value="09:00">09:00</option>
                                  <option value="10:00">10:00</option>
                                  <option value="11:00">11:00</option>
                                  <option value="14:00">14:00</option>
                                  <option value="15:00">15:00</option>
                                  <option value="16:00">16:00</option>
                                  <option value="17:00">17:00</option>
                                </Form.Select>
                              </td>
                              <td>
                                <Form.Select
                                  name="equipe"
                                  value={editFormData.equipe}
                                  onChange={handleEditFormChange}
                                  required
                                >
                                  {equipes.map(equipe => (
                                    <option key={equipe.id} value={equipe.nome}>
                                      {equipe.nome}
                                    </option>
                                  ))}
                                </Form.Select>
                              </td>
                              <td>
                                <Form.Select
                                  name="status"
                                  value={editFormData.status}
                                  onChange={handleEditFormChange}
                                  required
                                >
                                  <option value="pendente">Pendente</option>
                                  <option value="confirmado">Confirmado</option>
                                  <option value="cancelado">Cancelado</option>
                                </Form.Select>
                              </td>
                              <td>
                                {getNotificacaoInfo(agendamento)}
                              </td>
                              <td>
                                <Form.Control
                                  as="textarea"
                                  rows={2}
                                  name="observacoes"
                                  value={editFormData.observacoes}
                                  onChange={handleEditFormChange}
                                />
                              </td>
                              <td>
                                <div className="d-flex">
                                  <Button
                                    type="submit"
                                    className="btn btn-success shadow btn-xs sharp me-2"
                                  >
                                    <i className="fas fa-check"></i>
            </Button>
                                  <Button
                                    className="btn btn-secondary shadow btn-xs sharp"
                                    onClick={handleCancelClick}
                                  >
                                    <i className="fas fa-times"></i>
                                  </Button>
                                </div>
                              </td>
                            </>
                          ) : (
                            // Modo de visualização
                            <>
                              <td>
                                <div>
                                  <strong>{getClienteById(agendamento.clienteId)?.nome}</strong>
                                  <br />
                                  <small className="text-muted">{getClienteById(agendamento.clienteId)?.email}</small>
                                </div>
                              </td>
                              <td>{agendamento.servico}</td>
                              <td>{formatDate(agendamento.data)}</td>
                              <td>{agendamento.horario}</td>
                              <td>{agendamento.equipe}</td>
                              <td>{getStatusBadge(agendamento.status)}</td>
                              <td>
                                {getNotificacaoInfo(agendamento)}
                              </td>
                              <td>
                                {agendamento.observacoes ? (
                                  <span title={agendamento.observacoes}>
                                    {agendamento.observacoes.length > 30 
                                      ? `${agendamento.observacoes.substring(0, 30)}...` 
                                      : agendamento.observacoes
                                    }
                                  </span>
                                ) : (
                                  <span className="text-muted">-</span>
                                )}
                              </td>
                              <td>
                                <div className="d-flex">
                                  <Button
                                    className="btn btn-primary shadow btn-xs sharp me-2"
                                    onClick={() => setShowModal(true)}
                                    title="Adicionar Novo"
                                  >
                                    <i className="fa fa-plus"></i>
                                  </Button>
                                  <Button
                                    className="btn btn-secondary shadow btn-xs sharp me-2"
                                    onClick={(event) => handleEditClick(event, agendamento)}
                                    title="Editar"
                                  >
                                    <i className="fas fa-pen"></i>
                                  </Button>
                                  <Button
                                    className="btn btn-info shadow btn-xs sharp me-2"
                                    onClick={() => handleAgendamentoClick(agendamento)}
                                    title="Ver Rota"
                                  >
                                    <i className="fas fa-map-marker-alt"></i>
                                  </Button>
                                  <Button
                                    className="btn btn-success shadow btn-xs sharp me-2"
                                    onClick={() => confirmarAgendamento(agendamento.tokenConfirmacao)}
                                    title="Confirmar"
                                  >
                                    <i className="fas fa-check-circle"></i>
                                  </Button>
                                  <Button
                                    className="btn btn-danger shadow btn-xs sharp"
                                    onClick={() => cancelarAgendamento(agendamento.tokenConfirmacao)}
                                    title="Cancelar"
                                  >
                                    <i className="fas fa-times-circle"></i>
                                  </Button>
                                  <Button
                                    className="btn btn-danger shadow btn-xs sharp"
                                    onClick={() => handleDeleteClick(agendamento.id)}
                                    title="Excluir"
                                  >
                                    <i className="fa fa-trash"></i>
                                  </Button>
                                  <Button
                                    className="btn btn-warning shadow btn-xs sharp"
                                    onClick={() => reenviarNotificacao(agendamento)}
                                    title="Reenviar Notificação"
                                  >
                                    <i className="fas fa-redo"></i>
                                  </Button>
                                </div>
                              </td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal do mapa com rota */}
      <MapaRota
        show={showMapaModal}
        onHide={() => setShowMapaModal(false)}
        agendamento={selectedAgendamento}
        enderecoCliente={selectedAgendamento ? getClienteById(selectedAgendamento.clienteId)?.endereco : null}
        clientes={clientes}
      />
    </>
  );
};

export default Agendamentos;
