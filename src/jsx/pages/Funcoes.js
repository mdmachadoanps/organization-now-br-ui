import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/funcoes.css";

const Funcoes = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingFuncao, setEditingFuncao] = useState(null);
  const [funcoes, setFuncoes] = useState([]);
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    nivel: "",
    salarioBase: "",
    departamento: "",
    responsabilidades: "",
    requisitos: "",
    ativo: true
  });

  // Mock data para funções
  useEffect(() => {
    const mockFuncoes = [
      {
        id: 1,
        nome: "Técnico de Operações",
        descricao: "Responsável pela execução de operações técnicas",
        nivel: "junior",
        salarioBase: "2500.00",
        departamento: "Operações",
        responsabilidades: "Executar tarefas técnicas, seguir procedimentos",
        requisitos: "Ensino médio completo, experiência básica",
        ativo: true
      },
      {
        id: 2,
        nome: "Supervisor",
        descricao: "Coordena e supervisiona equipes operacionais",
        nivel: "pleno",
        salarioBase: "4500.00",
        departamento: "Operações",
        responsabilidades: "Supervisionar equipe, coordenar atividades",
        requisitos: "Ensino superior, experiência em liderança",
        ativo: true
      },
      {
        id: 3,
        nome: "Analista Administrativo",
        descricao: "Desenvolve atividades administrativas e analíticas",
        nivel: "pleno",
        salarioBase: "3500.00",
        departamento: "Administrativo",
        responsabilidades: "Análise de dados, relatórios, processos",
        requisitos: "Ensino superior em administração",
        ativo: true
      }
    ];
    setFuncoes(mockFuncoes);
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

    if (editingFuncao) {
      // Editar função existente
      setFuncoes(prev => prev.map(funcao => 
        funcao.id === editingFuncao.id 
          ? { ...funcao, ...formData }
          : funcao
      ));
    } else {
      // Nova função
      const newFuncao = {
        id: Date.now(),
        ...formData
      };
      setFuncoes(prev => [...prev, newFuncao]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (funcao) => {
    setEditingFuncao(funcao);
    setFormData(funcao);
    setShowModal(true);
  };

  const handleDelete = (funcaoId) => {
    if (window.confirm("Tem certeza que deseja excluir esta função?")) {
      setFuncoes(prev => prev.filter(funcao => funcao.id !== funcaoId));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      descricao: "",
      nivel: "",
      salarioBase: "",
      departamento: "",
      responsabilidades: "",
      requisitos: "",
      ativo: true
    });
    setEditingFuncao(null);
  };

  const getNivelBadge = (nivel) => {
    const variants = {
      junior: "info",
      pleno: "warning",
      senior: "success",
      especialista: "danger"
    };
    return <Badge bg={variants[nivel] || "secondary"}>{nivel}</Badge>;
  };

  const getStatusBadge = (ativo) => {
    return ativo ? 
      <Badge bg="success">Ativa</Badge> : 
      <Badge bg="secondary">Inativa</Badge>;
  };

  const openNewFuncaoModal = () => {
    resetForm();
    setShowModal(true);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <>
      <PageTitle
        activeMenu="Funções"
        motherMenu="Cadastros"
        pageContent="Gestão de Funções"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Funções</h4>
              <Button variant="primary" onClick={openNewFuncaoModal}>
                <i className="fas fa-plus me-2"></i>Nova Função
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>Descrição</th>
                      <th>Nível</th>
                      <th>Departamento</th>
                      <th>Salário Base</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {funcoes.map(funcao => (
                      <tr key={funcao.id}>
                        <td>
                          <strong>{funcao.nome}</strong>
                        </td>
                        <td>{funcao.descricao}</td>
                        <td>{getNivelBadge(funcao.nivel)}</td>
                        <td>{funcao.departamento}</td>
                        <td>{formatCurrency(funcao.salarioBase)}</td>
                        <td>{getStatusBadge(funcao.ativo)}</td>
                        <td>
                          <Dropdown>
                            <Dropdown.Toggle variant="outline-secondary" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item onClick={() => handleEdit(funcao)}>
                                <i className="fas fa-edit me-2"></i>Editar
                              </Dropdown.Item>
                              <Dropdown.Item 
                                onClick={() => handleDelete(funcao.id)}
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

      {/* Modal para função */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingFuncao ? 'Editar Função' : 'Nova Função'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome da Função *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    placeholder="Ex: Técnico, Supervisor, Analista"
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Nível *</Form.Label>
                  <Form.Select
                    name="nivel"
                    value={formData.nivel}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="junior">Júnior</option>
                    <option value="pleno">Pleno</option>
                    <option value="senior">Sênior</option>
                    <option value="especialista">Especialista</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Descrição *</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="descricao"
                value={formData.descricao}
                onChange={handleInputChange}
                required
                placeholder="Breve descrição da função..."
              />
            </Form.Group>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Departamento *</Form.Label>
                  <Form.Select
                    name="departamento"
                    value={formData.departamento}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="Administrativo">Administrativo</option>
                    <option value="Operações">Operações</option>
                    <option value="Recursos Humanos">Recursos Humanos</option>
                    <option value="Financeiro">Financeiro</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Tecnologia">Tecnologia</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Vendas">Vendas</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Salário Base</Form.Label>
                  <Form.Control
                    type="number"
                    name="salarioBase"
                    value={formData.salarioBase}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Responsabilidades</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="responsabilidades"
                value={formData.responsabilidades}
                onChange={handleInputChange}
                placeholder="Principais responsabilidades da função..."
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Requisitos</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="requisitos"
                value={formData.requisitos}
                onChange={handleInputChange}
                placeholder="Requisitos mínimos para a função..."
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="ativo"
                checked={formData.ativo}
                onChange={handleInputChange}
                label="Função ativa"
              />
            </Form.Group>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editingFuncao ? 'Atualizar' : 'Salvar'} Função
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Funcoes;
