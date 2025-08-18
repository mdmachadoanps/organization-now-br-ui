import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Dropdown, Alert } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/equipes.css";

const Equipes = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingEquipe, setEditingEquipe] = useState(null);
  const [equipes, setEquipes] = useState([]);
  const [formData, setFormData] = useState({
    nome: "",
    escala: "",
    funcionario: "",
    funcao: "",
    dataInicio: "",
    dataFim: "",
    horaInicio: "",
    horaFim: "",
    status: "ativa",
    observacoes: ""
  });

  // Mock data para equipes
  useEffect(() => {
    const mockEquipes = [
      {
        id: 1,
        nome: "Equipe Manutenção ABC",
        escala: "Manutenção Preventiva - Cliente ABC",
        funcionario: "Carlos Oliveira",
        funcao: "Técnico de Operações",
        dataInicio: "2024-01-20",
        dataFim: "2024-01-22",
        horaInicio: "08:00",
        horaFim: "18:00",
        status: "ativa",
        observacoes: "Técnico especialista em sistemas"
      },
      {
        id: 2,
        nome: "Equipe Instalação XYZ",
        escala: "Instalação de Equipamentos - Cliente XYZ",
        funcionario: "Ana Paula Silva",
        funcao: "Supervisor",
        dataInicio: "2024-01-25",
        dataFim: "2024-01-25",
        horaInicio: "09:00",
        horaFim: "17:00",
        status: "ativa",
        observacoes: "Supervisão da instalação"
      },
      {
        id: 3,
        nome: "Equipe Manutenção ABC",
        escala: "Manutenção Preventiva - Cliente ABC",
        funcionario: "Pedro Costa",
        funcao: "Técnico de Operações",
        dataInicio: "2024-01-20",
        dataFim: "2024-01-22",
        horaInicio: "08:00",
        horaFim: "18:00",
        status: "ativa",
        observacoes: "Técnico auxiliar"
      }
    ];
    setEquipes(mockEquipes);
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

    if (editingEquipe) {
      // Editar equipe existente
      setEquipes(prev => prev.map(equipe => 
        equipe.id === editingEquipe.id 
          ? { ...equipe, ...formData }
          : equipe
      ));
    } else {
      // Nova equipe
      const newEquipe = {
        id: Date.now(),
        ...formData
      };
      setEquipes(prev => [...prev, newEquipe]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (equipe) => {
    setEditingEquipe(equipe);
    setFormData(equipe);
    setShowModal(true);
  };

  const handleDelete = (equipeId) => {
    if (window.confirm("Tem certeza que deseja excluir esta equipe?")) {
      setEquipes(prev => prev.filter(equipe => equipe.id !== equipeId));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      escala: "",
      funcionario: "",
      funcao: "",
      dataInicio: "",
      dataFim: "",
      horaInicio: "",
      horaFim: "",
      status: "ativa",
      observacoes: ""
    });
    setEditingEquipe(null);
  };

  const getStatusBadge = (status) => {
    const variants = {
      ativa: "success",
      inativa: "secondary",
      concluida: "info"
    };
    return <Badge bg={variants[status] || "secondary"}>{status}</Badge>;
  };

  const openNewEquipeModal = () => {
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

  // Agrupar equipes por nome para mostrar membros
  const getEquipesAgrupadas = () => {
    const agrupadas = {};
    equipes.forEach(equipe => {
      if (!agrupadas[equipe.nome]) {
        agrupadas[equipe.nome] = [];
      }
      agrupadas[equipe.nome].push(equipe);
    });
    return agrupadas;
  };

  return (
    <>
      <PageTitle
        activeMenu="Equipes"
        motherMenu="Cadastros"
        pageContent="Gestão de Equipes"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Equipes</h4>
              <Button variant="primary" onClick={openNewEquipeModal}>
                <i className="fas fa-plus me-2"></i>Nova Equipe
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                {Object.entries(getEquipesAgrupadas()).map(([nomeEquipe, membros]) => (
                  <div key={nomeEquipe} className="equipe-grupo mb-4">
                    <h5 className="mb-3">
                      <i className="fas fa-users me-2"></i>
                      {nomeEquipe}
                      <Badge bg="info" className="ms-2">{membros.length} membros</Badge>
                    </h5>
                    <Table responsive hover className="mb-0">
                      <thead>
                        <tr>
                          <th>Funcionário</th>
                          <th>Função</th>
                          <th>Escala</th>
                          <th>Período</th>
                          <th>Duração</th>
                          <th>Status</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {membros.map(membro => (
                          <tr key={membro.id}>
                            <td>
                              <strong>{membro.funcionario}</strong>
                            </td>
                            <td>{membro.funcao}</td>
                            <td>
                              <small className="text-muted">{membro.escala}</small>
                            </td>
                            <td>
                              {membro.dataInicio} a {membro.dataFim}
                              <br />
                              <small className="text-muted">
                                {membro.horaInicio} - {membro.horaFim}
                              </small>
                            </td>
                            <td>{getDuracao(membro.dataInicio, membro.dataFim)}</td>
                            <td>{getStatusBadge(membro.status)}</td>
                            <td>
                              <Dropdown>
                                <Dropdown.Toggle variant="outline-secondary" size="sm">
                                  <i className="fas fa-ellipsis-v"></i>
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  <Dropdown.Item onClick={() => handleEdit(membro)}>
                                    <i className="fas fa-edit me-2"></i>Editar
                                  </Dropdown.Item>
                                  <Dropdown.Item 
                                    onClick={() => handleDelete(membro.id)}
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
                  </div>
                ))}
              </PerfectScrollbar>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Modal para equipe */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingEquipe ? 'Editar Membro da Equipe' : 'Novo Membro da Equipe'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome da Equipe *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    placeholder="Ex: Equipe Manutenção ABC"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Escala *</Form.Label>
                  <Form.Control
                    type="text"
                    name="escala"
                    value={formData.escala}
                    onChange={handleInputChange}
                    required
                    placeholder="Escala associada"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Funcionário *</Form.Label>
                  <Form.Control
                    type="text"
                    name="funcionario"
                    value={formData.funcionario}
                    onChange={handleInputChange}
                    required
                    placeholder="Nome do funcionário"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Função *</Form.Label>
                  <Form.Control
                    type="text"
                    name="funcao"
                    value={formData.funcao}
                    onChange={handleInputChange}
                    required
                    placeholder="Função na equipe"
                  />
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
                    <option value="ativa">Ativa</option>
                    <option value="inativa">Inativa</option>
                    <option value="concluida">Concluída</option>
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
                    placeholder="Observações sobre o membro..."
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
              {editingEquipe ? 'Atualizar' : 'Salvar'} Membro
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Equipes;
