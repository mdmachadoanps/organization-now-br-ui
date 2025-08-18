import React, { useState } from "react";
import { Card, Button, Form, Row, Col, Alert, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../../css/login-interessado.css";

const LoginInteressado = () => {
  const [showCadastroModal, setShowCadastroModal] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    senha: ""
  });
  const [cadastroData, setCadastroData] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    telefone: "",
    empresa: "",
    interesse: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCadastroChange = (e) => {
    const { name, value } = e.target;
    setCadastroData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Simulação de login
    if (formData.email && formData.senha) {
      setSuccess("Login realizado com sucesso! Redirecionando...");
      // Aqui você implementaria a lógica real de login
    } else {
      setError("Por favor, preencha todos os campos.");
    }
  };

  const handleCadastro = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (cadastroData.senha !== cadastroData.confirmarSenha) {
      setError("As senhas não coincidem!");
      return;
    }

    if (!cadastroData.nome || !cadastroData.email || !cadastroData.senha) {
      setError("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    // Simulação de cadastro
    setSuccess("Cadastro realizado com sucesso! Você pode fazer login agora.");
    setShowCadastroModal(false);
    setCadastroData({
      nome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
      telefone: "",
      empresa: "",
      interesse: ""
    });
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="container">
          <Row className="justify-content-center align-items-center min-vh-100">
            <Col md={6} lg={5} xl={4}>
              <Card className="login-card">
                <Card.Body className="p-5">
                  <div className="text-center mb-4">
                    <h2 className="login-title">Sistema de Gestão</h2>
                    <p className="login-subtitle">Faça login para acessar o sistema</p>
                  </div>

                  {error && <Alert variant="danger">{error}</Alert>}
                  {success && <Alert variant="success">{success}</Alert>}

                  <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="seu@email.com"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Senha</Form.Label>
                      <Form.Control
                        type="password"
                        name="senha"
                        value={formData.senha}
                        onChange={handleInputChange}
                        placeholder="Sua senha"
                        required
                      />
                    </Form.Group>

                    <Button 
                      variant="primary" 
                      type="submit" 
                      className="w-100 mb-3"
                    >
                      Entrar
                    </Button>

                    <div className="text-center">
                      <Button
                        variant="link"
                        className="text-decoration-none"
                        onClick={() => setShowCadastroModal(true)}
                      >
                        Não tem uma conta? Cadastre-se
                      </Button>
                    </div>
                  </Form>

                  <hr className="my-4" />

                  <div className="text-center">
                    <Link to="/login" className="text-decoration-none">
                      <Button variant="outline-secondary" size="sm">
                        Área Administrativa
                      </Button>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* Modal de Cadastro */}
      <Modal show={showCadastroModal} onHide={() => setShowCadastroModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Cadastro de Interessado</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCadastro}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome Completo *</Form.Label>
                  <Form.Control
                    type="text"
                    name="nome"
                    value={cadastroData.nome}
                    onChange={handleCadastroChange}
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
                    value={cadastroData.email}
                    onChange={handleCadastroChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Senha *</Form.Label>
                  <Form.Control
                    type="password"
                    name="senha"
                    value={cadastroData.senha}
                    onChange={handleCadastroChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Confirmar Senha *</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmarSenha"
                    value={cadastroData.confirmarSenha}
                    onChange={handleCadastroChange}
                    required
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
                    value={cadastroData.telefone}
                    onChange={handleCadastroChange}
                    placeholder="(11) 99999-9999"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Empresa</Form.Label>
                  <Form.Control
                    type="text"
                    name="empresa"
                    value={cadastroData.empresa}
                    onChange={handleCadastroChange}
                    placeholder="Nome da empresa"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Interesse</Form.Label>
              <Form.Select
                name="interesse"
                value={cadastroData.interesse}
                onChange={handleCadastroChange}
              >
                <option value="">Selecione seu interesse</option>
                <option value="gestao_equipes">Gestão de Equipes</option>
                <option value="agendamentos">Sistema de Agendamentos</option>
                <option value="gestao_funcionarios">Gestão de Funcionários</option>
                <option value="gestao_clientes">Gestão de Clientes</option>
                <option value="outro">Outro</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCadastroModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              Cadastrar
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default LoginInteressado;
