import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { 
    loadClientes, 
    createClienteAction, 
    updateClienteAction, 
    deactivateClienteAction,
    searchClientesAction
} from '../../store/actions/ClienteActions';
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Alert, Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import PageTitle from "../layouts/PageTitle";
import "../../css/clientes.css";

const Clientes = () => {
  const dispatch = useDispatch();
  const { clientes, loading, error, successMessage, searchResults } = useSelector(state => state.clientes);
  
  const [showModal, setShowModal] = useState(false);
  const [editingCliente, setEditingCliente] = useState(null);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    endereco: "",
    cnpj: "",
    observacoes: "",
    ativo: true
  });

  // Carregar clientes ao montar o componente
  useEffect(() => {
    dispatch(loadClientes());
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
    
    try {
      const clienteData = {
        nome: formData.nome.trim(),
        email: formData.email.trim(),
        telefone: formData.telefone.trim(),
        endereco: formData.endereco.trim(),
        cnpj: formData.cnpj.trim(),
        observacoes: formData.observacoes.trim()
      };
      
      if (editingCliente) {
        dispatch(updateClienteAction(editingCliente.id, clienteData));
      } else {
        dispatch(createClienteAction(clienteData));
      }
      
      resetForm();
      setShowModal(false);
    } catch (error) {
      console.error('Erro ao salvar cliente:', error);
    }
  };

  const handleEdit = (cliente) => {
    setEditingCliente(cliente);
    setFormData({
      nome: cliente.nome,
      email: cliente.email,
      telefone: cliente.telefone || "",
      endereco: cliente.endereco || "",
      cnpj: cliente.cnpj || "",
      observacoes: cliente.observacoes || "",
      ativo: cliente.ativo
    });
    setShowModal(true);
  };

  const handleDelete = async (clienteId) => {
    if (window.confirm("Tem certeza que deseja desativar este cliente?")) {
      try {
        await dispatch(deactivateClienteAction(clienteId));
      } catch (error) {
        console.error('Erro ao desativar cliente:', error);
      }
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      dispatch(searchClientesAction(searchTerm.trim()));
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
      dispatch(loadClientes());
    }
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setShowSearchResults(false);
    dispatch(loadClientes());
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      email: "",
      telefone: "",
      endereco: "",
      cnpj: "",
      observacoes: "",
      ativo: true
    });
    setEditingCliente(null);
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

  // Dados para exibição (busca ou todos)
  const displayClientes = showSearchResults ? searchResults : clientes;

  // Formatar CNPJ
  const formatCNPJ = (cnpj) => {
    if (!cnpj) return '-';
    // Formato: XX.XXX.XXX/XXXX-XX
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  };

  // Formatar telefone
  const formatTelefone = (telefone) => {
    if (!telefone) return '-';
    // Formato: (XX) XXXXX-XXXX
    const cleaned = telefone.replace(/\D/g, '');
    if (cleaned.length === 11) {
      return `(${cleaned.slice(0,2)}) ${cleaned.slice(2,7)}-${cleaned.slice(7)}`;
    }
    return telefone;
  };

  return (
    <>
      <PageTitle
        activeMenu="Clientes"
        motherMenu="Cadastros"
        pageContent="Gestão de Clientes"
      />
      
      {/* Alertas */}
      {showSuccessAlert && successMessage && (
        <Alert variant="success" dismissible onClose={() => setShowSuccessAlert(false)}>
          {successMessage}
        </Alert>
      )}
      
      {error && (
        <Alert variant="danger" dismissible onClose={() => dispatch({ type: 'CLIENTES_ERROR', payload: null })}>
          {error}
        </Alert>
      )}
      
      {/* Barra de Busca */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row>
              <Col md={8}>
                <Form.Group>
                  <Form.Label>Buscar Cliente</Form.Label>
                  <div className="input-group">
                    <Form.Control
                      type="text"
                      placeholder="Nome, email ou CNPJ..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Button variant="primary" type="submit" disabled={loading}>
                      <i className="fas fa-search"></i>
                    </Button>
                  </div>
                </Form.Group>
              </Col>
              <Col md={4} className="d-flex align-items-end">
                {showSearchResults && (
                  <Button 
                    variant="outline-secondary" 
                    onClick={handleClearSearch}
                    className="me-2"
                  >
                    <i className="fas fa-times me-2"></i>Limpar Busca
                  </Button>
                )}
                <Button 
                  variant="success" 
                  onClick={() => dispatch(loadClientes())}
                  disabled={loading}
                >
                  <i className="fas fa-sync-alt me-2"></i>Atualizar
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
      
      <div className="row">
        <div className="col-12">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="card-title">
                {showSearchResults ? 'Resultados da Busca' : 'Lista de Clientes'}
                {showSearchResults && searchResults.length > 0 && (
                  <Badge bg="info" className="ms-2">{searchResults.length} resultado(s)</Badge>
                )}
              </h4>
              <Button variant="primary" onClick={openNewClienteModal} disabled={loading}>
                <i className="fas fa-plus me-2"></i>Novo Cliente
              </Button>
            </Card.Header>
            <Card.Body>
              <PerfectScrollbar style={{ height: "600px" }}>
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Carregando...</span>
                    </div>
                    <p className="mt-3">Carregando clientes...</p>
                  </div>
                ) : (
                  <Table responsive hover>
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Telefone</th>
                        <th>CNPJ</th>
                        <th>Endereço</th>
                        <th>Status</th>
                        <th>Data Criação</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayClientes.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="text-center py-4">
                            {showSearchResults ? 'Nenhum cliente encontrado na busca' : 'Nenhum cliente cadastrado'}
                          </td>
                        </tr>
                      ) : (
                        displayClientes.map(cliente => (
                          <tr key={cliente.id}>
                            <td>
                              <div className="d-flex align-items-center">
                                <div className="avatar avatar-sm me-3">
                                  <div className="avatar-title rounded-circle bg-info">
                                    {cliente.nome.charAt(0).toUpperCase()}
                                  </div>
                                </div>
                                <div>
                                  <h6 className="mb-0">{cliente.nome}</h6>
                                  <small className="text-muted">ID: {cliente.id}</small>
                                </div>
                              </div>
                            </td>
                            <td>{cliente.email}</td>
                            <td>{formatTelefone(cliente.telefone)}</td>
                            <td>{formatCNPJ(cliente.cnpj)}</td>
                            <td>
                              <div className="text-truncate" style={{ maxWidth: '200px' }} title={cliente.endereco || '-'}>
                                {cliente.endereco || '-'}
                              </div>
                            </td>
                            <td>{getStatusBadge(cliente.ativo)}</td>
                            <td>{cliente.dataCriacao ? new Date(cliente.dataCriacao).toLocaleDateString('pt-BR') : '-'}</td>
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
                                    disabled={!cliente.ativo}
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

      {/* Modal para cliente */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingCliente ? 'Editar Cliente' : 'Novo Cliente'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome/Razão Social *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    placeholder="Nome completo ou razão social"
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
                    placeholder="email@exemplo.com"
                  />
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
                  <Form.Label>CNPJ</Form.Label>
                  <Form.Control
                    type="text"
                    name="cnpj"
                    value={formData.cnpj}
                    onChange={handleInputChange}
                    placeholder="00.000.000/0000-00"
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Endereço</Form.Label>
              <Form.Control
                type="text"
                name="endereco"
                value={formData.endereco}
                onChange={handleInputChange}
                placeholder="Endereço completo"
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Observações</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="observacoes"
                value={formData.observacoes}
                onChange={handleInputChange}
                placeholder="Observações adicionais sobre o cliente"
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
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Salvando...
                </>
              ) : (
                `${editingCliente ? 'Atualizar' : 'Salvar'} Cliente`
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Clientes;
