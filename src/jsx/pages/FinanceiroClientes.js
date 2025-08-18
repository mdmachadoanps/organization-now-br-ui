import React, { useState, useEffect } from 'react';
import { Card, Button, Modal, Form, Table, Badge, Dropdown } from 'react-bootstrap';
import '../../css/financeiro-clientes.css';

const FinanceiroClientes = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [clients, setClients] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpfCnpj: '',
    type: 'physical', // physical ou legal
    creditLimit: '',
    paymentTerms: '30', // 30, 60, 90 dias
    status: 'active', // active, blocked, pending
    observations: ''
  });

  useEffect(() => {
    // Mock data para clientes financeiros
    setClients([
      {
        id: 1,
        name: 'João Silva',
        email: 'joao@email.com',
        phone: '(11) 99999-9999',
        cpfCnpj: '123.456.789-00',
        type: 'physical',
        creditLimit: 'R$ 5.000,00',
        paymentTerms: '30',
        status: 'active',
        balance: 'R$ 1.250,00',
        lastPayment: '15/01/2024',
        observations: 'Cliente pontual nos pagamentos'
      },
      {
        id: 2,
        name: 'Empresa ABC Ltda',
        email: 'contato@abc.com.br',
        phone: '(11) 3333-3333',
        cnpj: '12.345.678/0001-90',
        type: 'legal',
        creditLimit: 'R$ 50.000,00',
        paymentTerms: '60',
        status: 'active',
        balance: 'R$ 12.500,00',
        lastPayment: '10/01/2024',
        observations: 'Empresa com bom histórico'
      },
      {
        id: 3,
        name: 'Maria Santos',
        email: 'maria@email.com',
        phone: '(11) 88888-8888',
        cpfCnpj: '987.654.321-00',
        type: 'physical',
        creditLimit: 'R$ 3.000,00',
        paymentTerms: '30',
        status: 'blocked',
        balance: 'R$ 2.800,00',
        lastPayment: '05/12/2023',
        observations: 'Cliente com pagamentos em atraso'
      }
    ]);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingClient) {
      // Atualizar cliente existente
      setClients(prev => prev.map(client => 
        client.id === editingClient.id 
          ? { ...formData, id: client.id }
          : client
      ));
    } else {
      // Adicionar novo cliente
      const newClient = {
        ...formData,
        id: Date.now(),
        balance: 'R$ 0,00',
        lastPayment: '-'
      };
      setClients(prev => [...prev, newClient]);
    }
    resetForm();
    setShowModal(false);
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      cpfCnpj: client.cpfCnpj || client.cnpj,
      type: client.type,
      creditLimit: client.creditLimit.replace('R$ ', '').replace(',', '.'),
      paymentTerms: client.paymentTerms,
      status: client.status,
      observations: client.observations
    });
    setShowModal(true);
  };

  const handleDelete = (clientId) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      setClients(prev => prev.filter(client => client.id !== clientId));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      cpfCnpj: '',
      type: 'physical',
      creditLimit: '',
      paymentTerms: '30',
      status: 'active',
      observations: ''
    });
    setEditingClient(null);
  };

  const openNewClientModal = () => {
    resetForm();
    setShowModal(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge bg="success">Ativo</Badge>;
      case 'blocked':
        return <Badge bg="danger">Bloqueado</Badge>;
      case 'pending':
        return <Badge bg="warning">Pendente</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getTypeLabel = (type) => {
    return type === 'physical' ? 'Pessoa Física' : 'Pessoa Jurídica';
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-xl-12">
          <div className="row">
            <div className="col-xl-12">
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Clientes Financeiros</h4>
                  <Button variant="primary" onClick={openNewClientModal}>
                    <i className="fas fa-plus me-2"></i>
                    Novo Cliente
                  </Button>
                </Card.Header>
                <Card.Body>
                  <div className="table-responsive">
                    <Table className="table table-striped">
                      <thead>
                        <tr>
                          <th>Nome/Razão Social</th>
                          <th>Tipo</th>
                          <th>CPF/CNPJ</th>
                          <th>Limite de Crédito</th>
                          <th>Saldo</th>
                          <th>Prazo de Pagamento</th>
                          <th>Status</th>
                          <th>Último Pagamento</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clients.map((client) => (
                          <tr key={client.id}>
                            <td>
                              <div>
                                <strong>{client.name}</strong>
                                <br />
                                <small className="text-muted">{client.email}</small>
                                <br />
                                <small className="text-muted">{client.phone}</small>
                              </div>
                            </td>
                            <td>{getTypeLabel(client.type)}</td>
                            <td>{client.cpfCnpj || client.cnpj}</td>
                            <td>{client.creditLimit}</td>
                            <td>
                              <span className={client.balance.includes('-') ? 'text-danger' : 'text-success'}>
                                {client.balance}
                              </span>
                            </td>
                            <td>{client.paymentTerms} dias</td>
                            <td>{getStatusBadge(client.status)}</td>
                            <td>{client.lastPayment}</td>
                            <td>
                              <Dropdown>
                                <Dropdown.Toggle variant="outline-secondary" size="sm">
                                  Ações
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  <Dropdown.Item onClick={() => handleEdit(client)}>
                                    <i className="fas fa-edit me-2"></i>Editar
                                  </Dropdown.Item>
                                  <Dropdown.Item onClick={() => handleDelete(client.id)}>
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
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Modal para Adicionar/Editar Cliente */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingClient ? 'Editar Cliente' : 'Novo Cliente'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Nome/Razão Social *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </div>
              <div className="col-md-6">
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
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Telefone</Form.Label>
                  <Form.Control
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Tipo de Pessoa *</Form.Label>
                  <Form.Select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="physical">Pessoa Física</option>
                    <option value="legal">Pessoa Jurídica</option>
                  </Form.Select>
                </Form.Group>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>{formData.type === 'physical' ? 'CPF' : 'CNPJ'} *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cpfCnpj"
                    value={formData.cpfCnpj}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Limite de Crédito *</Form.Label>
                  <Form.Control
                    type="text"
                    name="creditLimit"
                    value={formData.creditLimit}
                    onChange={handleInputChange}
                    placeholder="Ex: 5000.00"
                    required
                  />
                </Form.Group>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Prazo de Pagamento *</Form.Label>
                  <Form.Select
                    name="paymentTerms"
                    value={formData.paymentTerms}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="30">30 dias</option>
                    <option value="60">60 dias</option>
                    <option value="90">90 dias</option>
                  </Form.Select>
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Status *</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="active">Ativo</option>
                    <option value="blocked">Bloqueado</option>
                    <option value="pending">Pendente</option>
                  </Form.Select>
                </Form.Group>
              </div>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Observações</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="observations"
                value={formData.observations}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editingClient ? 'Atualizar' : 'Salvar'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default FinanceiroClientes;
