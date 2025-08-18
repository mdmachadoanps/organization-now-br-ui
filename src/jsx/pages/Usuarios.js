import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Alert, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/usuarios.css";

const Usuarios = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    perfil: "",
    telefone: "",
    ativo: true
  });

  // Mock data para usuários
  useEffect(() => {
    const mockUsuarios = [
      {
        id: 1,
        nome: "João Silva",
        email: "joao@empresa.com",
        perfil: "admin",
        telefone: "(11) 99999-9999",
        ativo: true,
        dataCriacao: "2024-01-15"
      },
      {
        id: 2,
        nome: "Maria Santos",
        email: "maria@empresa.com",
        perfil: "gestor",
        telefone: "(11) 88888-8888",
        ativo: true,
        dataCriacao: "2024-01-16"
      },
      {
        id: 3,
        nome: "Pedro Costa",
        email: "pedro@empresa.com",
        perfil: "operador",
        telefone: "(11) 77777-7777",
        ativo: false,
        dataCriacao: "2024-01-17"
      }
    ];
    setUsuarios(mockUsuarios);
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
    
    if (formData.senha !== formData.confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }

    if (editingUser) {
      // Editar usuário existente
      setUsuarios(prev => prev.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...formData, senha: formData.senha || user.senha }
          : user
      ));
    } else {
      // Novo usuário
      const newUser = {
        id: Date.now(),
        ...formData,
        dataCriacao: new Date().toISOString().split('T')[0]
      };
      setUsuarios(prev => [...prev, newUser]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      nome: user.nome,
      email: user.email,
      senha: "",
      confirmarSenha: "",
      perfil: user.perfil,
      telefone: user.telefone,
      ativo: user.ativo
    });
    setShowModal(true);
  };

  const handleDelete = (userId) => {
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      setUsuarios(prev => prev.filter(user => user.id !== userId));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
      perfil: "",
      telefone: "",
      ativo: true
    });
    setEditingUser(null);
  };

  const getPerfilBadge = (perfil) => {
    const variants = {
      admin: "danger",
      gestor: "warning",
      operador: "info"
    };
    return <Badge bg={variants[perfil]}>{perfil}</Badge>;
  };

  const getStatusBadge = (ativo) => {
    return ativo ? 
      <Badge bg="success">Ativo</Badge> : 
      <Badge bg="secondary">Inativo</Badge>;
  };

  const openNewUserModal = () => {
    resetForm();
    setShowModal(true);
  };

  return (
    <>
      <PageTitle
        activeMenu="Usuários"
        motherMenu="Cadastros"
        pageContent="Gestão de Usuários"
      />
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Usuários</h4>
              <Button variant="primary" onClick={openNewUserModal}>
                <i className="fas fa-plus me-2"></i>Novo Usuário
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>Email</th>
                      <th>Perfil</th>
                      <th>Telefone</th>
                      <th>Status</th>
                      <th>Data Criação</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map(user => (
                      <tr key={user.id}>
                        <td>{user.nome}</td>
                        <td>{user.email}</td>
                        <td>{getPerfilBadge(user.perfil)}</td>
                        <td>{user.telefone}</td>
                        <td>{getStatusBadge(user.ativo)}</td>
                        <td>{user.dataCriacao}</td>
                        <td>
                          <Dropdown>
                            <Dropdown.Toggle variant="outline-secondary" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item onClick={() => handleEdit(user)}>
                                <i className="fas fa-edit me-2"></i>Editar
                              </Dropdown.Item>
                              <Dropdown.Item 
                                onClick={() => handleDelete(user.id)}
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

      {/* Modal para usuário */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingUser ? 'Editar Usuário' : 'Novo Usuário'}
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
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email *</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Senha {!editingUser && '*'}</Form.Label>
                  <Form.Control
                    type="password"
                    name="senha"
                    value={formData.senha}
                    onChange={handleInputChange}
                    required={!editingUser}
                    placeholder={editingUser ? "Deixe em branco para manter" : ""}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Confirmar Senha {!editingUser && '*'}</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmarSenha"
                    value={formData.confirmarSenha}
                    onChange={handleInputChange}
                    required={!editingUser}
                    placeholder={editingUser ? "Deixe em branco para manter" : ""}
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Perfil *</Form.Label>
                  <Form.Select
                    name="perfil"
                    value={formData.perfil}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione um perfil</option>
                    <option value="admin">Administrador</option>
                    <option value="gestor">Gestor</option>
                    <option value="operador">Operador</option>
                  </Form.Select>
                </Form.Group>
              </Col>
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
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="ativo"
                checked={formData.ativo}
                onChange={handleInputChange}
                label="Usuário ativo"
              />
            </Form.Group>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editingUser ? 'Atualizar' : 'Salvar'} Usuário
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Usuarios;
