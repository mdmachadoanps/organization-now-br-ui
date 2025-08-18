import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/funcionarios.css";

const Funcionarios = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingFuncionario, setEditingFuncionario] = useState(null);
  const [funcionarios, setFuncionarios] = useState([]);
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    rg: "",
    dataNascimento: "",
    telefone: "",
    email: "",
    endereco: "",
    cidade: "",
    estado: "",
    cep: "",
    cargo: "",
    departamento: "",
    dataAdmissao: "",
    salario: "",
    ativo: true
  });

  // Mock data para funcionários
  useEffect(() => {
    const mockFuncionarios = [
      {
        id: 1,
        nome: "Carlos Oliveira",
        cpf: "123.456.789-00",
        rg: "12.345.678-9",
        dataNascimento: "1985-03-15",
        telefone: "(11) 99999-9999",
        email: "carlos@empresa.com",
        endereco: "Rua das Flores, 123",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01234-567",
        cargo: "Técnico",
        departamento: "Operações",
        dataAdmissao: "2020-01-15",
        salario: "3500.00",
        ativo: true
      },
      {
        id: 2,
        nome: "Ana Paula Silva",
        cpf: "987.654.321-00",
        rg: "98.765.432-1",
        dataNascimento: "1990-07-22",
        telefone: "(11) 88888-8888",
        email: "ana@empresa.com",
        endereco: "Av. Paulista, 456",
        cidade: "São Paulo",
        estado: "SP",
        cep: "01310-100",
        cargo: "Supervisor",
        departamento: "Administrativo",
        dataAdmissao: "2019-06-10",
        salario: "4500.00",
        ativo: true
      }
    ];
    setFuncionarios(mockFuncionarios);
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

    if (editingFuncionario) {
      // Editar funcionário existente
      setFuncionarios(prev => prev.map(func => 
        func.id === editingFuncionario.id 
          ? { ...func, ...formData }
          : func
      ));
    } else {
      // Novo funcionário
      const newFuncionario = {
        id: Date.now(),
        ...formData
      };
      setFuncionarios(prev => [...prev, newFuncionario]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (funcionario) => {
    setEditingFuncionario(funcionario);
    setFormData(funcionario);
    setShowModal(true);
  };

  const handleDelete = (funcionarioId) => {
    if (window.confirm("Tem certeza que deseja excluir este funcionário?")) {
      setFuncionarios(prev => prev.filter(func => func.id !== funcionarioId));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      cpf: "",
      rg: "",
      dataNascimento: "",
      telefone: "",
      email: "",
      endereco: "",
      cidade: "",
      estado: "",
      cep: "",
      cargo: "",
      departamento: "",
      dataAdmissao: "",
      salario: "",
      ativo: true
    });
    setEditingFuncionario(null);
  };

  const getStatusBadge = (ativo) => {
    return ativo ? 
      <Badge bg="success">Ativo</Badge> : 
      <Badge bg="secondary">Inativo</Badge>;
  };

  const openNewFuncionarioModal = () => {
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
        activeMenu="Funcionários"
        motherMenu="Cadastros"
        pageContent="Gestão de Funcionários"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Funcionários</h4>
              <Button variant="primary" onClick={openNewFuncionarioModal}>
                <i className="fas fa-plus me-2"></i>Novo Funcionário
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>CPF</th>
                      <th>Cargo</th>
                      <th>Departamento</th>
                      <th>Telefone</th>
                      <th>Data Admissão</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {funcionarios.map(funcionario => (
                      <tr key={funcionario.id}>
                        <td>{funcionario.nome}</td>
                        <td>{funcionario.cpf}</td>
                        <td>{funcionario.cargo}</td>
                        <td>{funcionario.departamento}</td>
                        <td>{funcionario.telefone}</td>
                        <td>{funcionario.dataAdmissao}</td>
                        <td>{getStatusBadge(funcionario.ativo)}</td>
                        <td>
                          <Dropdown>
                            <Dropdown.Toggle variant="outline-secondary" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item onClick={() => handleEdit(funcionario)}>
                                <i className="fas fa-edit me-2"></i>Editar
                              </Dropdown.Item>
                              <Dropdown.Item 
                                onClick={() => handleDelete(funcionario.id)}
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

      {/* Modal para funcionário */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingFuncionario ? 'Editar Funcionário' : 'Novo Funcionário'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome Completo *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>CPF *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleInputChange}
                    required
                    placeholder="000.000.000-00"
                  />
                </Form.Group>
              </Col>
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
            </Row>
            
            <Row>
              <Col md={4}>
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
              <Col md={4}>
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
              <Col md={4}>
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
            
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Cargo *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cargo"
                    value={formData.cargo}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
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
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Data de Admissão *</Form.Label>
                  <Form.Control
                    type="date"
                    name="dataAdmissao"
                    value={formData.dataAdmissao}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Salário</Form.Label>
                  <Form.Control
                    type="number"
                    name="salario"
                    value={formData.salario}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Check
                    type="checkbox"
                    name="ativo"
                    checked={formData.ativo}
                    onChange={handleInputChange}
                    label="Funcionário ativo"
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
              {editingFuncionario ? 'Atualizar' : 'Salvar'} Funcionário
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Funcionarios;
