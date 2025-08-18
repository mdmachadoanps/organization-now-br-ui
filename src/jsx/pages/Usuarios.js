import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { 
    loadUsuarios, 
    createUsuarioAction, 
    updateUsuarioAction, 
    deactivateUsuarioAction, 
    activateUsuarioAction 
} from '../../store/actions/UsuarioActions';
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Alert, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/usuarios.css";

const Usuarios = () => {
  const dispatch = useDispatch();
  const { usuarios, loading, error, successMessage } = useSelector(state => state.usuarios);
  
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    perfil: "FUNCIONARIO",
    telefone: "",
    ativo: true
  });

  // Carregar usuários ao montar o componente
  useEffect(() => {
    dispatch(loadUsuarios());
  }, [dispatch]);

  // Mostrar mensagem de sucesso
  useEffect(() => {
    if (successMessage) {
      setShowSuccessAlert(true);
      setTimeout(() => setShowSuccessAlert(false), 5000);
    }
  }, [successMessage]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validações
    if (!formData.nome.trim()) {
      alert("Nome é obrigatório!");
      return;
    }
    
    if (!formData.email.trim()) {
      alert("Email é obrigatório!");
      return;
    }
    
    if (!formData.perfil) {
      alert("Perfil é obrigatório!");
      return;
    }
    
    if (!editingUser && (!formData.senha || formData.senha.length < 6)) {
      alert("Senha deve ter pelo menos 6 caracteres!");
      return;
    }
    
    if (formData.senha && formData.senha !== formData.confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }
    
    try {
      const usuarioData = {
        nome: formData.nome.trim(),
        email: formData.email.trim(),
        telefone: formData.telefone.trim(),
        perfil: formData.perfil
      };
      
      // Só incluir senha se estiver sendo criado ou se a senha foi alterada
      if (!editingUser || formData.senha) {
        usuarioData.senha = formData.senha;
      }
      
      if (editingUser) {
        dispatch(updateUsuarioAction(editingUser.id, usuarioData));
      } else {
        dispatch(createUsuarioAction(usuarioData));
      }
      
      resetForm();
      setShowModal(false);
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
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

  const handleDelete = async (userId) => {
    if (window.confirm("Tem certeza que deseja desativar este usuário?")) {
      try {
        await dispatch(deactivateUsuarioAction(userId));
      } catch (error) {
        console.error('Erro ao desativar usuário:', error);
      }
    }
  };

  const handleToggleStatus = async (usuario) => {
    try {
      if (usuario.ativo) {
        await dispatch(deactivateUsuarioAction(usuario.id));
      } else {
        await dispatch(activateUsuarioAction(usuario.id));
      }
    } catch (error) {
      console.error('Erro ao alterar status do usuário:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
      perfil: "FUNCIONARIO",
      telefone: "",
      ativo: true
    });
    setEditingUser(null);
  };

  const getPerfilBadge = (perfil) => {
    const variants = {
      'ADMIN': "danger",
      'GESTOR': "warning",
      'FUNCIONARIO': "info"
    };
    return <Badge bg={variants[perfil] || "secondary"}>{perfil}</Badge>;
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
      
      {/* Alertas */}
      {showSuccessAlert && successMessage && (
        <Alert variant="success" dismissible onClose={() => setShowSuccessAlert(false)}>
          {successMessage}
        </Alert>
      )}
      
      {error && (
        <Alert variant="danger" dismissible onClose={() => dispatch({ type: 'USUARIOS_ERROR', payload: null })}>
          {error}
        </Alert>
      )}
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">Lista de Usuários</h4>
              <Button variant="primary" onClick={openNewUserModal} disabled={loading}>
                <i className="fas fa-plus me-2"></i>Novo Usuário
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Carregando...</span>
                    </div>
                    <p className="mt-3">Carregando usuários...</p>
                  </div>
                ) : (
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
                      {usuarios.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="text-center py-4">
                            Nenhum usuário encontrado
                          </td>
                        </tr>
                      ) : (
                        usuarios.map(user => (
                          <tr key={user.id}>
                            <td>{user.nome}</td>
                            <td>{user.email}</td>
                            <td>{getPerfilBadge(user.perfil)}</td>
                            <td>{user.telefone || '-'}</td>
                            <td>{getStatusBadge(user.ativo)}</td>
                            <td>{user.dataCriacao ? new Date(user.dataCriacao).toLocaleDateString('pt-BR') : '-'}</td>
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
                                    onClick={() => handleToggleStatus(user)}
                                    className={user.ativo ? "text-warning" : "text-success"}
                                  >
                                    <i className={`fas ${user.ativo ? 'fa-times' : 'fa-check'} me-2`}></i>
                                    {user.ativo ? 'Desativar' : 'Ativar'}
                                  </Dropdown.Item>
                                  <Dropdown.Item 
                                    onClick={() => handleDelete(user.id)}
                                    className="text-danger"
                                    disabled={!user.ativo}
                                  >
                                    <i className="fas fa-trash me-2"></i>Excluir
                                  </Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </Table>
                )}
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
                  <Form.Label>Telefone *</Form.Label>
                  <Form.Control
                    type="tel"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    placeholder="(11) 99999-9999"
                    required
                  />
                </Form.Group>
              </Col>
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
                    <option value="FUNCIONARIO">Funcionário</option>
                    <option value="GESTOR">Gestor</option>
                    <option value="ADMIN">Administrador</option>
                  </Form.Select>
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
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Salvando...
                </>
              ) : (
                `${editingUser ? 'Atualizar' : 'Salvar'} Usuário`
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Usuarios;
