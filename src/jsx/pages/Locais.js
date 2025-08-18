import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/locais.css";

const Locais = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingLocal, setEditingLocal] = useState(null);
  const [locais, setLocais] = useState([]);
  const [formData, setFormData] = useState({
    nome: "",
    endereco: "",
    cidade: "",
    estado: "",
    cep: "",
    telefone: "",
    email: "",
    responsavel: "",
    capacidade: "",
    tipo: "",
    observacoes: "",
    ativo: true
  });

  // Mock data para locais
  useEffect(() => {
    const mockLocais = [
      {
        id: 1,
        nome: "Escritório Central",
        endereco: "Av. Paulista, 1000",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01310-100",
        telefone: "(11) 3333-3333",
        email: "contato@escritorio.com",
        responsavel: "Maria Santos",
        capacidade: "50",
        tipo: "escritorio",
        observacoes: "Sede da empresa",
        ativo: true
      },
      {
        id: 2,
        nome: "Galpão Industrial",
        endereco: "Rua Industrial, 500",
        cidade: "Campinas",
        estado: "SP",
        cep: "13000-000",
        telefone: "(19) 4444-4444",
        email: "galpao@empresa.com",
        responsavel: "João Silva",
        capacidade: "200",
        tipo: "industrial",
        observacoes: "Galpão para operações",
        ativo: true
      }
    ];
    setLocais(mockLocais);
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

    if (editingLocal) {
      // Editar local existente
      setLocais(prev => prev.map(local => 
        local.id === editingLocal.id 
          ? { ...local, ...formData }
          : local
      ));
    } else {
      // Novo local
      const newLocal = {
        id: Date.now(),
        ...formData
      };
      setLocais(prev => [...prev, newLocal]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (local) => {
    setEditingLocal(local);
    setFormData(local);
    setShowModal(true);
  };

  const handleDelete = (localId) => {
    if (window.confirm("Tem certeza que deseja excluir este local?")) {
      setLocais(prev => prev.filter(local => local.id !== localId));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      endereco: "",
      cidade: "",
      estado: "",
      cep: "",
      telefone: "",
      email: "",
      responsavel: "",
      capacidade: "",
      tipo: "",
      observacoes: "",
      ativo: true
    });
    setEditingLocal(null);
  };

  const getTipoBadge = (tipo) => {
    const variants = {
      escritorio: "info",
      industrial: "warning",
      comercial: "success",
      residencial: "secondary"
    };
    return <Badge bg={variants[tipo] || "secondary"}>{tipo}</Badge>;
  };

  const getStatusBadge = (ativo) => {
    return ativo ? 
      <Badge bg="success">Ativo</Badge> : 
      <Badge bg="secondary">Inativo</Badge>;
  };

  const openNewLocalModal = () => {
    resetForm();
    setShowModal(true);
  };

  return (
    <>
      <PageTitle
        activeMenu="Locais"
        motherMenu="Cadastros"
        pageContent="Gestão de Locais"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Locais</h4>
              <Button variant="primary" onClick={openNewLocalModal}>
                <i className="fas fa-plus me-2"></i>Novo Local
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>Tipo</th>
                      <th>Endereço</th>
                      <th>Cidade</th>
                      <th>Responsável</th>
                      <th>Capacidade</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {locais.map(local => (
                      <tr key={local.id}>
                        <td>{local.nome}</td>
                        <td>{getTipoBadge(local.tipo)}</td>
                        <td>{local.endereco}</td>
                        <td>{local.cidade}</td>
                        <td>{local.responsavel}</td>
                        <td>{local.capacidade} pessoas</td>
                        <td>{getStatusBadge(local.ativo)}</td>
                        <td>
                          <Dropdown>
                            <Dropdown.Toggle variant="outline-secondary" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item onClick={() => handleEdit(local)}>
                                <i className="fas fa-edit me-2"></i>Editar
                              </Dropdown.Item>
                              <Dropdown.Item 
                                onClick={() => handleDelete(local.id)}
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

      {/* Modal para local */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingLocal ? 'Editar Local' : 'Novo Local'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome do Local *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    placeholder="Ex: Escritório Central, Galpão Industrial"
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Tipo *</Form.Label>
                  <Form.Select
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="escritorio">Escritório</option>
                    <option value="industrial">Industrial</option>
                    <option value="comercial">Comercial</option>
                    <option value="residencial">Residencial</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Endereço *</Form.Label>
                  <Form.Control
                    type="text"
                    name="endereco"
                    value={formData.endereco}
                    onChange={handleInputChange}
                    required
                    placeholder="Rua, número, complemento"
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>CEP</Form.Label>
                  <Form.Control
                    type="text"
                    name="cep"
                    value={formData.cep}
                    onChange={handleInputChange}
                    placeholder="00000-000"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Cidade *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Estado *</Form.Label>
                  <Form.Select
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="AC">Acre</option>
                    <option value="AL">Alagoas</option>
                    <option value="AP">Amapá</option>
                    <option value="AM">Amazonas</option>
                    <option value="BA">Bahia</option>
                    <option value="CE">Ceará</option>
                    <option value="DF">Distrito Federal</option>
                    <option value="ES">Espírito Santo</option>
                    <option value="GO">Goiás</option>
                    <option value="MA">Maranhão</option>
                    <option value="MT">Mato Grosso</option>
                    <option value="MS">Mato Grosso do Sul</option>
                    <option value="MG">Minas Gerais</option>
                    <option value="PA">Pará</option>
                    <option value="PB">Paraíba</option>
                    <option value="PR">Paraná</option>
                    <option value="PE">Pernambuco</option>
                    <option value="PI">Piauí</option>
                    <option value="RJ">Rio de Janeiro</option>
                    <option value="RN">Rio Grande do Norte</option>
                    <option value="RS">Rio Grande do Sul</option>
                    <option value="RO">Rondônia</option>
                    <option value="RR">Roraima</option>
                    <option value="SC">Santa Catarina</option>
                    <option value="SP">São Paulo</option>
                    <option value="SE">Sergipe</option>
                    <option value="TO">Tocantins</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Telefone</Form.Label>
                  <Form.Control
                    type="tel"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    placeholder="(11) 99999-9999"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@exemplo.com"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Responsável</Form.Label>
                  <Form.Control
                    type="text"
                    name="responsavel"
                    value={formData.responsavel}
                    onChange={handleInputChange}
                    placeholder="Nome do responsável pelo local"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Capacidade (pessoas)</Form.Label>
                  <Form.Control
                    type="number"
                    name="capacidade"
                    value={formData.capacidade}
                    onChange={handleInputChange}
                    min="1"
                    placeholder="0"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Observações</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="observacoes"
                value={formData.observacoes}
                onChange={handleInputChange}
                placeholder="Informações adicionais sobre o local..."
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="ativo"
                checked={formData.ativo}
                onChange={handleInputChange}
                label="Local ativo"
              />
            </Form.Group>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editingLocal ? 'Atualizar' : 'Salvar'} Local
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Locais;
