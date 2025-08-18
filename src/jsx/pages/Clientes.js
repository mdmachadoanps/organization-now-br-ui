import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/clientes.css";

const Clientes = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingCliente, setEditingCliente] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [formData, setFormData] = useState({
    nome: "",
    tipo: "pessoa_fisica", // pessoa_fisica ou pessoa_juridica
    cpfCnpj: "",
    rg: "",
    dataNascimento: "",
    telefone: "",
    email: "",
    endereco: "",
    cidade: "",
    estado: "",
    cep: "",
    observacoes: "",
    ativo: true
  });

  // Mock data para clientes
  useEffect(() => {
    const mockClientes = [
      {
        id: 1,
        nome: "Empresa ABC Ltda",
        tipo: "pessoa_juridica",
        cpfCnpj: "12.345.678/0001-90",
        rg: "",
        dataNascimento: "",
        telefone: "(11) 3333-3333",
        email: "contato@abc.com.br",
        endereco: "Av. Paulista, 1000",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01310-100",
        observacoes: "Cliente corporativo",
        ativo: true
      },
      {
        id: 2,
        nome: "João da Silva",
        tipo: "pessoa_fisica",
        cpfCnpj: "123.456.789-00",
        rg: "12.345.678-9",
        dataNascimento: "1980-05-15",
        telefone: "(11) 99999-9999",
        email: "joao@email.com",
        endereco: "Rua das Flores, 123",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01234-567",
        observacoes: "Cliente residencial",
        ativo: true
      }
    ];
    setClientes(mockClientes);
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

    if (editingCliente) {
      // Editar cliente existente
      setClientes(prev => prev.map(cliente => 
        cliente.id === editingCliente.id 
          ? { ...cliente, ...formData }
          : cliente
      ));
    } else {
      // Novo cliente
      const newCliente = {
        id: Date.now(),
        ...formData
      };
      setClientes(prev => [...prev, newCliente]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (cliente) => {
    setEditingCliente(cliente);
    setFormData(cliente);
    setShowModal(true);
  };

  const handleDelete = (clienteId) => {
    if (window.confirm("Tem certeza que deseja excluir este cliente?")) {
      setClientes(prev => prev.filter(cliente => cliente.id !== clienteId));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      tipo: "pessoa_fisica",
      cpfCnpj: "",
      rg: "",
      dataNascimento: "",
      telefone: "",
      email: "",
      endereco: "",
      cidade: "",
      estado: "",
      cep: "",
      observacoes: "",
      ativo: true
    });
    setEditingCliente(null);
  };

  const getTipoBadge = (tipo) => {
    return tipo === 'pessoa_fisica' ? 
      <Badge bg="info">Pessoa Física</Badge> : 
      <Badge bg="warning">Pessoa Jurídica</Badge>;
  };

  const getStatusBadge = (ativo) => {
    return ativo ? 
      <Badge bg="success">Ativo</Badge> : 
      <Badge bg="secondary">Inativo</Badge>;
  };

  const openNewClienteModal = () => {
    resetForm();
    setShowModal(true);
  };

  const getCpfCnpjLabel = () => {
    return formData.tipo === 'pessoa_fisica' ? 'CPF *' : 'CNPJ *';
  };

  const getCpfCnpjPlaceholder = () => {
    return formData.tipo === 'pessoa_fisica' ? '000.000.000-00' : '00.000.000/0000-00';
  };

  return (
    <>
      <PageTitle
        activeMenu="Clientes"
        motherMenu="Cadastros"
        pageContent="Gestão de Clientes"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Clientes</h4>
              <Button variant="primary" onClick={openNewClienteModal}>
                <i className="fas fa-plus me-2"></i>Novo Cliente
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Nome/Razão Social</th>
                      <th>Tipo</th>
                      <th>CPF/CNPJ</th>
                      <th>Telefone</th>
                      <th>Email</th>
                      <th>Cidade</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientes.map(cliente => (
                      <tr key={cliente.id}>
                        <td>{cliente.nome}</td>
                        <td>{getTipoBadge(cliente.tipo)}</td>
                        <td>{cliente.cpfCnpj}</td>
                        <td>{cliente.telefone}</td>
                        <td>{cliente.email}</td>
                        <td>{cliente.cidade}</td>
                        <td>{getStatusBadge(cliente.ativo)}</td>
                        <td>
                          <Dropdown>
                            <Dropdown.Toggle variant="outline-secondary" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item onClick={() => handleEdit(cliente)}>
                                <i className="fas fa-edit me-2"></i>Editar
                              </Dropdown.Item>
                              <Dropdown.Item 
                                onClick={() => handleDelete(cliente.id)}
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

      {/* Modal para cliente */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingCliente ? 'Editar Cliente' : 'Novo Cliente'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome/Razão Social *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    placeholder={formData.tipo === 'pessoa_fisica' ? 'Nome completo' : 'Razão social'}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Tipo de Pessoa *</Form.Label>
                  <Form.Select
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="pessoa_fisica">Pessoa Física</option>
                    <option value="pessoa_juridica">Pessoa Jurídica</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>{getCpfCnpjLabel()}</Form.Label>
                  <Form.Control
                    type="text"
                    name="cpfCnpj"
                    value={formData.cpfCnpj}
                    onChange={handleInputChange}
                    required
                    placeholder={getCpfCnpjPlaceholder()}
                  />
                </Form.Group>
              </Col>
              {formData.tipo === 'pessoa_fisica' && (
                <>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>RG</Form.Label>
                      <Form.Control
                        type="text"
                        name="rg"
                        value={formData.rg}
                        onChange={handleInputChange}
                        placeholder="00.000.000-0"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Data de Nascimento</Form.Label>
                      <Form.Control
                        type="date"
                        name="dataNascimento"
                        value={formData.dataNascimento}
                        onChange={handleInputChange}
                      />
                    </Form.Group>
                  </Col>
                </>
              )}
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Telefone *</Form.Label>
                  <Form.Control
                    type="tel"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    required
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
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Endereço</Form.Label>
                  <Form.Control
                    type="text"
                    name="endereco"
                    value={formData.endereco}
                    onChange={handleInputChange}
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
                  <Form.Label>Cidade</Form.Label>
                  <Form.Control
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Estado</Form.Label>
                  <Form.Select
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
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
            
            <Form.Group className="mb-3">
              <Form.Label>Observações</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="observacoes"
                value={formData.observacoes}
                onChange={handleInputChange}
                placeholder="Informações adicionais sobre o cliente..."
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="ativo"
                checked={formData.ativo}
                onChange={handleInputChange}
                label="Cliente ativo"
              />
            </Form.Group>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editingCliente ? 'Atualizar' : 'Salvar'} Cliente
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Clientes;
