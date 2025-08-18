import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Dropdown, Alert } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/escalas.css";

const Escalas = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingEscala, setEditingEscala] = useState(null);
  const [escalas, setEscalas] = useState([]);
  const [formData, setFormData] = useState({
    titulo: "",
    cliente: "",
    local: "",
    responsavel: "",
    dataInicio: "",
    dataFim: "",
    horaInicio: "",
    horaFim: "",
    descricao: "",
    prioridade: "media",
    status: "planejada",
    observacoes: ""
  });

  // Mock data para escalas
  useEffect(() => {
    const mockEscalas = [
      {
        id: 1,
        titulo: "Manutenção Preventiva - Cliente ABC",
        cliente: "Empresa ABC Ltda",
        local: "Escritório Central",
        responsavel: "João Silva",
        dataInicio: "2024-01-20",
        dataFim: "2024-01-22",
        horaInicio: "08:00",
        horaFim: "18:00",
        descricao: "Manutenção preventiva dos sistemas",
        prioridade: "alta",
        status: "em_andamento",
        observacoes: "Equipe de 5 técnicos necessária"
      },
      {
        id: 2,
        titulo: "Instalação de Equipamentos - Cliente XYZ",
        cliente: "João da Silva",
        local: "Galpão Industrial",
        responsavel: "Maria Santos",
        dataInicio: "2024-01-25",
        dataFim: "2024-01-25",
        horaInicio: "09:00",
        horaFim: "17:00",
        descricao: "Instalação de novos equipamentos",
        prioridade: "media",
        status: "planejada",
        observacoes: "Equipe de 3 técnicos"
      }
    ];
    setEscalas(mockEscalas);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingEscala) {
      // Editar escala existente
      setEscalas(prev => prev.map(escala => 
        escala.id === editingEscala.id 
          ? { ...escala, ...formData }
          : escala
      ));
    } else {
      // Nova escala
      const newEscala = {
        id: Date.now(),
        ...formData
      };
      setEscalas(prev => [...prev, newEscala]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (escala) => {
    setEditingEscala(escala);
    setFormData(escala);
    setShowModal(true);
  };

  const handleDelete = (escalaId) => {
    if (window.confirm("Tem certeza que deseja excluir esta escala?")) {
      setEscalas(prev => prev.filter(escala => escala.id !== escalaId));
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: "",
      cliente: "",
      local: "",
      responsavel: "",
      dataInicio: "",
      dataFim: "",
      horaInicio: "",
      horaFim: "",
      descricao: "",
      prioridade: "media",
      status: "planejada",
      observacoes: ""
    });
    setEditingEscala(null);
  };

  const getPrioridadeBadge = (prioridade) => {
    const variants = {
      baixa: "success",
      media: "warning",
      alta: "danger"
    };
    return <Badge bg={variants[prioridade] || "secondary"}>{prioridade}</Badge>;
  };

  const getStatusBadge = (status) => {
    const variants = {
      planejada: "info",
      em_andamento: "warning",
      concluida: "success",
      cancelada: "secondary"
    };
    return <Badge bg={variants[status] || "secondary"}>{status}</Badge>;
  };

  const openNewEscalaModal = () => {
    resetForm();
    setShowModal(true);
  };

  const getDuracao = (dataInicio, dataFim) => {
    if (!dataInicio || !dataFim) return "-";
    const inicio = new Date(dataInicio);
    const fim = new Date(dataFim);
    const diffTime = Math.abs(fim - inicio);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1 ? "1 dia" : `${diffDays} dias`;
  };

  return (
    <>
      <PageTitle
        activeMenu="Escalas"
        motherMenu="Cadastros"
        pageContent="Gestão de Escalas"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Escalas</h4>
              <Button variant="primary" onClick={openNewEscalaModal}>
                <i className="fas fa-plus me-2"></i>Nova Escala
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>Cliente</th>
                      <th>Local</th>
                      <th>Responsável</th>
                      <th>Período</th>
                      <th>Duração</th>
                      <th>Prioridade</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {escalas.map(escala => (
                      <tr key={escala.id}>
                        <td>
                          <strong>{escala.titulo}</strong>
                          <br />
                          <small className="text-muted">{escala.descricao}</small>
                        </td>
                        <td>{escala.cliente}</td>
                        <td>{escala.local}</td>
                        <td>{escala.responsavel}</td>
                        <td>
                          {escala.dataInicio} a {escala.dataFim}
                          <br />
                          <small className="text-muted">
                            {escala.horaInicio} - {escala.horaFim}
                          </small>
                        </td>
                        <td>{getDuracao(escala.dataInicio, escala.dataFim)}</td>
                        <td>{getPrioridadeBadge(escala.prioridade)}</td>
                        <td>{getStatusBadge(escala.status)}</td>
                        <td>
                          <Dropdown>
                            <Dropdown.Toggle variant="outline-secondary" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item onClick={() => handleEdit(escala)}>
                                <i className="fas fa-edit me-2"></i>Editar
                              </Dropdown.Item>
                              <Dropdown.Item 
                                onClick={() => handleDelete(escala.id)}
                                className="text-danger"
                              >
                                <i className="fas fa-trash me-2"></i>Excluir
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </PerfectScrollbar>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Modal para escala */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingEscala ? 'Editar Escala' : 'Nova Escala'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Título da Escala *</Form.Label>
              <Form.Control
                type="text"
                name="titulo"
                value={formData.titulo}
                onChange={handleInputChange}
                required
                placeholder="Ex: Manutenção Preventiva - Cliente ABC"
              />
            </Form.Group>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Cliente *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cliente"
                    value={formData.cliente}
                    onChange={handleInputChange}
                    required
                    placeholder="Nome do cliente"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Local *</Form.Label>
                  <Form.Control
                    type="text"
                    name="local"
                    value={formData.local}
                    onChange={handleInputChange}
                    required
                    placeholder="Local de execução"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Responsável *</Form.Label>
                  <Form.Control
                    type="text"
                    name="responsavel"
                    value={formData.responsavel}
                    onChange={handleInputChange}
                    required
                    placeholder="Nome do responsável"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Prioridade *</Form.Label>
                  <Form.Select
                    name="prioridade"
                    value={formData.prioridade}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Data Início *</Form.Label>
                  <Form.Control
                    type="date"
                    name="dataInicio"
                    value={formData.dataInicio}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Data Fim *</Form.Label>
                  <Form.Control
                    type="date"
                    name="dataFim"
                    value={formData.dataFim}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Hora Início</Form.Label>
                  <Form.Control
                    type="time"
                    name="horaInicio"
                    value={formData.horaInicio}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Hora Fim</Form.Label>
                  <Form.Control
                    type="time"
                    name="horaFim"
                    value={formData.horaFim}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Descrição *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="descricao"
                value={formData.descricao}
                onChange={handleInputChange}
                required
                placeholder="Descrição detalhada da escala..."
              />
            </Form.Group>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status *</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="planejada">Planejada</option>
                    <option value="em_andamento">Em Andamento</option>
                    <option value="concluida">Concluída</option>
                    <option value="cancelada">Cancelada</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Observações</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="observacoes"
                    value={formData.observacoes}
                    onChange={handleInputChange}
                    placeholder="Observações adicionais..."
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editingEscala ? 'Atualizar' : 'Salvar'} Escala
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Escalas;
