import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Alert } from "react-bootstrap";
import { nanoid } from 'nanoid';
import swal from "sweetalert";
import "../../css/contratos.css";

const Contratos = () => {
  const [contratos, setContratos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editContentId, setEditContentId] = useState(null);
  const [selectedContrato, setSelectedContrato] = useState(null);
  
  const [formData, setFormData] = useState({
    clienteId: "",
    tipoContrato: "recorrente",
    servicos: [],
    valor: "",
    frequencia: "semanal",
    dataInicio: "",
    dataFim: "",
    status: "ativo",
    observacoes: "",
    termos: ""
  });

  const [editFormData, setEditFormData] = useState({
    clienteId: "",
    tipoContrato: "recorrente",
    servicos: [],
    valor: "",
    frequencia: "semanal",
    dataInicio: "",
    dataFim: "",
    status: "ativo",
    observacoes: "",
    termos: ""
  });

  // Mock data para clientes
  const clientes = [
    { id: 1, nome: "João Silva", email: "joao@email.com", telefone: "(11) 99999-9999" },
    { id: 2, nome: "Maria Santos", email: "maria@email.com", telefone: "(11) 88888-8888" },
    { id: 3, nome: "Pedro Costa", email: "pedro@email.com", telefone: "(11) 77777-7777" },
    { id: 4, nome: "Ana Oliveira", email: "ana@email.com", telefone: "(11) 66666-6666" },
    { id: 5, nome: "Carlos Mendes", email: "carlos@email.com", telefone: "(11) 55555-5555" }
  ];

  // Mock data para contratos
  useEffect(() => {
    const mockContratos = [
      {
        id: 1,
        clienteId: 1,
        tipoContrato: "recorrente",
        servicos: ["Limpeza Residencial", "Organização"],
        valor: 150.00,
        frequencia: "semanal",
        dataInicio: "2024-01-01",
        dataFim: "2024-12-31",
        status: "ativo",
        observacoes: "Contrato de limpeza semanal",
        termos: "Serviço de limpeza completa toda segunda-feira",
        proximaExecucao: "2024-01-15"
      },
      {
        id: 2,
        clienteId: 2,
        tipoContrato: "unico",
        servicos: ["Limpeza Pós-Obra"],
        valor: 500.00,
        frequencia: "unico",
        dataInicio: "2024-01-10",
        dataFim: "2024-01-10",
        status: "concluido",
        observacoes: "Limpeza após reforma",
        termos: "Limpeza completa da residência após obra",
        proximaExecucao: "2024-01-10"
      }
    ];
    setContratos(mockContratos);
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
    
    let error = false;
    let errorMsg = '';
    
    if (formData.clienteId === "") {
      error = true;
      errorMsg = 'Por favor, selecione um cliente';
    } else if (formData.servicos.length === 0) {
      error = true;
      errorMsg = 'Por favor, selecione pelo menos um serviço';
    } else if (formData.valor === "") {
      error = true;
      errorMsg = 'Por favor, informe o valor';
    } else if (formData.dataInicio === "") {
      error = true;
      errorMsg = 'Por favor, selecione a data de início';
    }

    if (!error) {
      const newContrato = {
        id: nanoid(),
        ...formData,
        proximaExecucao: formData.dataInicio
      };
      
      setContratos(prev => [...prev, newContrato]);
      setFormData({
        clienteId: "",
        tipoContrato: "recorrente",
        servicos: [],
        valor: "",
        frequencia: "semanal",
        dataInicio: "",
        dataFim: "",
        status: "ativo",
        observacoes: "",
        termos: ""
      });
      setShowModal(false);
      swal('Sucesso!', 'Contrato criado com sucesso!', "success");
    } else {
      swal('Erro!', errorMsg, "error");
    }
  };

  const handleEditClick = (event, contrato) => {
    event.preventDefault();
    setEditContentId(contrato.id);
    setEditFormData(contrato);
  };

  const handleEditFormSubmit = (event) => {
    event.preventDefault();
    
    let error = false;
    let errorMsg = '';
    
    if (editFormData.clienteId === "") {
      error = true;
      errorMsg = 'Por favor, selecione um cliente';
    } else if (editFormData.servicos.length === 0) {
      error = true;
      errorMsg = 'Por favor, selecione pelo menos um serviço';
    } else if (editFormData.valor === "") {
      error = true;
      errorMsg = 'Por favor, informe o valor';
    } else if (editFormData.dataInicio === "") {
      error = true;
      errorMsg = 'Por favor, selecione a data de início';
    }

    if (!error) {
      const editedContrato = {
        id: editContentId,
        ...editFormData
      };
      
      const newContratos = [...contratos];
      const index = contratos.findIndex((contrato) => contrato.id === editContentId);
      newContratos[index] = editedContrato;
      setContratos(newContratos);
      setEditContentId(null);
      swal('Sucesso!', 'Contrato atualizado com sucesso!', "success");
    } else {
      swal('Erro!', errorMsg, "error");
    }
  };

  const handleCancelClick = () => {
    setEditContentId(null);
  };

  const handleDeleteClick = (contratoId) => {
    swal({
      title: "Tem certeza?",
      text: "Esta ação não pode ser desfeita!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        const newContratos = contratos.filter((contrato) => contrato.id !== contratoId);
        setContratos(newContratos);
        swal('Sucesso!', 'Contrato excluído com sucesso!', "success");
      }
    });
  };

  const getStatusBadge = (status) => {
    const variants = {
      ativo: "success",
      pendente: "warning",
      cancelado: "danger",
      concluido: "info"
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  const getClienteById = (clienteId) => {
    return clientes.find(cliente => cliente.id === clienteId);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  // Funções para estatísticas
  const getTotalContratos = () => contratos.length;
  const getContratosAtivos = () => contratos.filter(c => c.status === 'ativo').length;
  const getValorTotalContratos = () => contratos.reduce((sum, c) => sum + parseFloat(c.valor), 0);
  const getContratosRecorrentes = () => contratos.filter(c => c.tipoContrato === 'recorrente').length;

  return (
    <>
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Gestão de Contratos</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i>Novo Contrato
        </Button>
      </div>

      {/* Dashboard de Estatísticas */}
      <div className="row mb-4">
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-primary">
                  <i className="fas fa-file-contract text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getTotalContratos()}</span>
                  </h3>
                  <p className="mb-0">Total de Contratos</p>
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
                    <span className="counter ml-0">{getContratosAtivos()}</span>
                  </h3>
                  <p className="mb-0">Contratos Ativos</p>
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
                  <i className="fas fa-sync-alt text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getContratosRecorrentes()}</span>
                  </h3>
                  <p className="mb-0">Contratos Recorrentes</p>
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
                  <i className="fas fa-dollar-sign text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{formatCurrency(getValorTotalContratos())}</span>
                  </h3>
                  <p className="mb-0">Valor Total</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabela de Contratos */}
      <div className="card">
        <div className="card-header">
          <h4 className="card-title">Lista de Contratos</h4>
        </div>
        <div className="card-body">
          <div className="w-100 table-responsive">
            <form onSubmit={handleEditFormSubmit}>
              <Table className="display w-100 dataTable">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Tipo</th>
                    <th>Serviços</th>
                    <th>Valor</th>
                    <th>Frequência</th>
                    <th>Data Início</th>
                    <th>Status</th>
                    <th>Próxima Execução</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {contratos.map((contrato, index) => (
                    <tr key={index}>
                      {editContentId === contrato.id ? (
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
                              name="tipoContrato"
                              value={editFormData.tipoContrato}
                              onChange={handleEditFormChange}
                              required
                            >
                              <option value="recorrente">Recorrente</option>
                              <option value="unico">Único</option>
                            </Form.Select>
                          </td>
                          <td>
                            <Form.Control
                              type="text"
                              name="servicos"
                              value={editFormData.servicos.join(', ')}
                              onChange={handleEditFormChange}
                              placeholder="Serviços separados por vírgula"
                              required
                            />
                          </td>
                          <td>
                            <Form.Control
                              type="number"
                              name="valor"
                              value={editFormData.valor}
                              onChange={handleEditFormChange}
                              step="0.01"
                              required
                            />
                          </td>
                          <td>
                            <Form.Select
                              name="frequencia"
                              value={editFormData.frequencia}
                              onChange={handleEditFormChange}
                              required
                            >
                              <option value="diario">Diário</option>
                              <option value="semanal">Semanal</option>
                              <option value="quinzenal">Quinzenal</option>
                              <option value="mensal">Mensal</option>
                              <option value="unico">Único</option>
                            </Form.Select>
                          </td>
                          <td>
                            <Form.Control
                              type="date"
                              name="dataInicio"
                              value={editFormData.dataInicio}
                              onChange={handleEditFormChange}
                              required
                            />
                          </td>
                          <td>
                            <Form.Select
                              name="status"
                              value={editFormData.status}
                              onChange={handleEditFormChange}
                              required
                            >
                              <option value="ativo">Ativo</option>
                              <option value="pendente">Pendente</option>
                              <option value="cancelado">Cancelado</option>
                              <option value="concluido">Concluído</option>
                            </Form.Select>
                          </td>
                          <td>
                            <Form.Control
                              type="date"
                              name="proximaExecucao"
                              value={editFormData.proximaExecucao}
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
                              <strong>{getClienteById(contrato.clienteId)?.nome}</strong>
                              <br />
                              <small className="text-muted">{getClienteById(contrato.clienteId)?.email}</small>
                            </div>
                          </td>
                          <td>
                            <Badge bg={contrato.tipoContrato === 'recorrente' ? 'primary' : 'secondary'}>
                              {contrato.tipoContrato === 'recorrente' ? 'Recorrente' : 'Único'}
                            </Badge>
                          </td>
                          <td>
                            {contrato.servicos.join(', ')}
                          </td>
                          <td>{formatCurrency(contrato.valor)}</td>
                          <td>{contrato.frequencia}</td>
                          <td>{formatDate(contrato.dataInicio)}</td>
                          <td>{getStatusBadge(contrato.status)}</td>
                          <td>{formatDate(contrato.proximaExecucao)}</td>
                          <td>
                            <div className="d-flex">
                              <Button
                                className="btn btn-secondary shadow btn-xs sharp me-2"
                                onClick={(event) => handleEditClick(event, contrato)}
                                title="Editar"
                              >
                                <i className="fas fa-pen"></i>
                              </Button>
                              <Button
                                className="btn btn-info shadow btn-xs sharp me-2"
                                onClick={() => setSelectedContrato(contrato)}
                                title="Ver Detalhes"
                              >
                                <i className="fas fa-eye"></i>
                              </Button>
                              <Button
                                className="btn btn-danger shadow btn-xs sharp"
                                onClick={() => handleDeleteClick(contrato.id)}
                                title="Excluir"
                              >
                                <i className="fa fa-trash"></i>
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

      {/* Modal para novo contrato */}
      <Modal className="modal fade" show={showModal} onHide={() => setShowModal(false)} size="lg">
        <div className="" role="document">
          <div className="">
            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h4 className="modal-title fs-20">Novo Contrato</h4>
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
                          <label className="text-black font-w500">Tipo de Contrato *</label>
                          <div className="contact-name">
                            <Form.Select
                              name="tipoContrato"
                              value={formData.tipoContrato}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="recorrente">Recorrente</option>
                              <option value="unico">Único</option>
                            </Form.Select>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Valor *</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="valor"
                              value={formData.valor}
                              onChange={handleInputChange}
                              step="0.01"
                              placeholder="0.00"
                              required
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Data de Início *</label>
                          <div className="contact-name">
                            <Form.Control
                              type="date"
                              name="dataInicio"
                              value={formData.dataInicio}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Frequência *</label>
                          <div className="contact-name">
                            <Form.Select
                              name="frequencia"
                              value={formData.frequencia}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="diario">Diário</option>
                              <option value="semanal">Semanal</option>
                              <option value="quinzenal">Quinzenal</option>
                              <option value="mensal">Mensal</option>
                              <option value="unico">Único</option>
                            </Form.Select>
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <div className="form-group mb-3">
                      <label className="text-black font-w500">Serviços *</label>
                      <div className="contact-name">
                        <Form.Control
                          type="text"
                          name="servicos"
                          value={formData.servicos.join(', ')}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            servicos: e.target.value.split(',').map(s => s.trim()).filter(s => s)
                          }))}
                          placeholder="Digite os serviços separados por vírgula"
                          required
                        />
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
                          placeholder="Observações sobre o contrato..."
                        />
                      </div>
                    </div>

                    <div className="form-group mb-3">
                      <label className="text-black font-w500">Termos e Condições</label>
                      <div className="contact-name">
                        <Form.Control
                          as="textarea"
                          rows={4}
                          name="termos"
                          value={formData.termos}
                          onChange={handleInputChange}
                          placeholder="Termos e condições do contrato..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">Criar Contrato</button>   
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-danger">
                  <i className="flaticon-delete-1"></i> Cancelar
                </button>      
              </div>
            </form>
          </div>
        </div>
      </Modal>

      {/* Modal de detalhes do contrato */}
      <Modal show={selectedContrato !== null} onHide={() => setSelectedContrato(null)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Detalhes do Contrato</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedContrato && (
            <div className="contrato-details">
              <Row>
                <Col md={6}>
                  <h6>Informações do Cliente</h6>
                  <p><strong>Nome:</strong> {getClienteById(selectedContrato.clienteId)?.nome}</p>
                  <p><strong>Email:</strong> {getClienteById(selectedContrato.clienteId)?.email}</p>
                  <p><strong>Telefone:</strong> {getClienteById(selectedContrato.clienteId)?.telefone}</p>
                </Col>
                <Col md={6}>
                  <h6>Informações do Contrato</h6>
                  <p><strong>Tipo:</strong> {selectedContrato.tipoContrato}</p>
                  <p><strong>Status:</strong> {getStatusBadge(selectedContrato.status)}</p>
                  <p><strong>Valor:</strong> {formatCurrency(selectedContrato.valor)}</p>
                  <p><strong>Frequência:</strong> {selectedContrato.frequencia}</p>
                </Col>
              </Row>
              <Row className="mt-3">
                <Col md={12}>
                  <h6>Serviços</h6>
                  <p>{selectedContrato.servicos.join(', ')}</p>
                </Col>
              </Row>
              <Row className="mt-3">
                <Col md={6}>
                  <h6>Datas</h6>
                  <p><strong>Início:</strong> {formatDate(selectedContrato.dataInicio)}</p>
                  <p><strong>Fim:</strong> {selectedContrato.dataFim ? formatDate(selectedContrato.dataFim) : 'Não definido'}</p>
                  <p><strong>Próxima Execução:</strong> {formatDate(selectedContrato.proximaExecucao)}</p>
                </Col>
                <Col md={6}>
                  <h6>Observações</h6>
                  <p>{selectedContrato.observacoes || 'Nenhuma observação'}</p>
                </Col>
              </Row>
              {selectedContrato.termos && (
                <Row className="mt-3">
                  <Col md={12}>
                    <h6>Termos e Condições</h6>
                    <p>{selectedContrato.termos}</p>
                  </Col>
                </Row>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedContrato(null)}>
            Fechar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Contratos;

