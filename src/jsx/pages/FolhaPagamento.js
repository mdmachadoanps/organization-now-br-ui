import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col, Badge, Table, Alert } from "react-bootstrap";
import { nanoid } from 'nanoid';
import swal from "sweetalert";
import "../../css/folha-pagamento.css";

const FolhaPagamento = () => {
  const [funcionarios, setFuncionarios] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editContentId, setEditContentId] = useState(null);
  const [selectedFuncionario, setSelectedFuncionario] = useState(null);
  const [mesCalculo, setMesCalculo] = useState(new Date().toISOString().slice(0, 7));
  
  const [formData, setFormData] = useState({
    nome: "",
    cargo: "",
    salarioBase: "",
    tipoContrato: "clt",
    horasTrabalhadas: "",
    diasTrabalhados: "",
    comissoes: "",
    bonus: "",
    descontos: "",
    beneficios: "",
    observacoes: ""
  });

  const [editFormData, setEditFormData] = useState({
    nome: "",
    cargo: "",
    salarioBase: "",
    tipoContrato: "clt",
    horasTrabalhadas: "",
    diasTrabalhados: "",
    comissoes: "",
    bonus: "",
    descontos: "",
    beneficios: "",
    observacoes: ""
  });

  // Mock data para funcionários
  useEffect(() => {
    const mockFuncionarios = [
      {
        id: 1,
        nome: "João Silva",
        cargo: "Técnico de Limpeza",
        salarioBase: 1500.00,
        tipoContrato: "clt",
        horasTrabalhadas: 176,
        diasTrabalhados: 22,
        comissoes: 200.00,
        bonus: 100.00,
        descontos: 150.00,
        beneficios: 300.00,
        observacoes: "Funcionário dedicado",
        mesCalculo: "2024-01"
      },
      {
        id: 2,
        nome: "Maria Santos",
        cargo: "Supervisor",
        salarioBase: 2500.00,
        tipoContrato: "clt",
        horasTrabalhadas: 176,
        diasTrabalhados: 22,
        comissoes: 300.00,
        bonus: 200.00,
        descontos: 250.00,
        beneficios: 400.00,
        observacoes: "Excelente desempenho",
        mesCalculo: "2024-01"
      },
      {
        id: 3,
        nome: "Pedro Costa",
        cargo: "Auxiliar",
        salarioBase: 1200.00,
        tipoContrato: "pj",
        horasTrabalhadas: 160,
        diasTrabalhados: 20,
        comissoes: 150.00,
        bonus: 50.00,
        descontos: 0.00,
        beneficios: 0.00,
        observacoes: "Contrato PJ",
        mesCalculo: "2024-01"
      }
    ];
    setFuncionarios(mockFuncionarios);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let error = false;
    let errorMsg = '';
    
    if (formData.nome === "") {
      error = true;
      errorMsg = 'Por favor, informe o nome do funcionário';
    } else if (formData.cargo === "") {
      error = true;
      errorMsg = 'Por favor, informe o cargo';
    } else if (formData.salarioBase === "") {
      error = true;
      errorMsg = 'Por favor, informe o salário base';
    }

    if (!error) {
      const newFuncionario = {
        id: nanoid(),
        ...formData,
        mesCalculo: mesCalculo
      };
      
      setFuncionarios(prev => [...prev, newFuncionario]);
      setFormData({
        nome: "",
        cargo: "",
        salarioBase: "",
        tipoContrato: "clt",
        horasTrabalhadas: "",
        diasTrabalhados: "",
        comissoes: "",
        bonus: "",
        descontos: "",
        beneficios: "",
        observacoes: ""
      });
      setShowModal(false);
      swal('Sucesso!', 'Funcionário adicionado com sucesso!', "success");
    } else {
      swal('Erro!', errorMsg, "error");
    }
  };

  const handleEditClick = (event, funcionario) => {
    event.preventDefault();
    setEditContentId(funcionario.id);
    setEditFormData(funcionario);
  };

  const handleEditFormSubmit = (event) => {
    event.preventDefault();
    
    let error = false;
    let errorMsg = '';
    
    if (editFormData.nome === "") {
      error = true;
      errorMsg = 'Por favor, informe o nome do funcionário';
    } else if (editFormData.cargo === "") {
      error = true;
      errorMsg = 'Por favor, informe o cargo';
    } else if (editFormData.salarioBase === "") {
      error = true;
      errorMsg = 'Por favor, informe o salário base';
    }

    if (!error) {
      const editedFuncionario = {
        id: editContentId,
        ...editFormData
      };
      
      const newFuncionarios = [...funcionarios];
      const index = funcionarios.findIndex((funcionario) => funcionario.id === editContentId);
      newFuncionarios[index] = editedFuncionario;
      setFuncionarios(newFuncionarios);
      setEditContentId(null);
      swal('Sucesso!', 'Funcionário atualizado com sucesso!', "success");
    } else {
      swal('Erro!', errorMsg, "error");
    }
  };

  const handleCancelClick = () => {
    setEditContentId(null);
  };

  const handleDeleteClick = (funcionarioId) => {
    swal({
      title: "Tem certeza?",
      text: "Esta ação não pode ser desfeita!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        const newFuncionarios = funcionarios.filter((funcionario) => funcionario.id !== funcionarioId);
        setFuncionarios(newFuncionarios);
        swal('Sucesso!', 'Funcionário excluído com sucesso!', "success");
      }
    });
  };

  const getTipoContratoBadge = (tipo) => {
    const variants = {
      clt: "primary",
      pj: "secondary",
      temporario: "warning"
    };
    return <Badge bg={variants[tipo]}>{tipo.toUpperCase()}</Badge>;
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  // Funções para cálculos de folha
  const calcularSalarioBruto = (funcionario) => {
    const salarioBase = parseFloat(funcionario.salarioBase) || 0;
    const comissoes = parseFloat(funcionario.comissoes) || 0;
    const bonus = parseFloat(funcionario.bonus) || 0;
    return salarioBase + comissoes + bonus;
  };

  const calcularSalarioLiquido = (funcionario) => {
    const salarioBruto = calcularSalarioBruto(funcionario);
    const descontos = parseFloat(funcionario.descontos) || 0;
    const beneficios = parseFloat(funcionario.beneficios) || 0;
    return salarioBruto - descontos + beneficios;
  };

  const calcularINSS = (salarioBruto) => {
    // Simulação de cálculo INSS
    if (salarioBruto <= 1320.00) return salarioBruto * 0.075;
    if (salarioBruto <= 2571.29) return salarioBruto * 0.09;
    if (salarioBruto <= 3856.94) return salarioBruto * 0.12;
    return salarioBruto * 0.14;
  };

  const calcularIRRF = (baseCalculo) => {
    // Simulação de cálculo IRRF
    if (baseCalculo <= 1903.98) return 0;
    if (baseCalculo <= 2826.65) return baseCalculo * 0.075 - 142.80;
    if (baseCalculo <= 3751.05) return baseCalculo * 0.15 - 354.80;
    if (baseCalculo <= 4664.68) return baseCalculo * 0.225 - 636.13;
    return baseCalculo * 0.275 - 869.36;
  };

  // Funções para estatísticas
  const getTotalFuncionarios = () => funcionarios.length;
  const getTotalSalarios = () => funcionarios.reduce((sum, f) => sum + calcularSalarioBruto(f), 0);
  const getTotalDescontos = () => funcionarios.reduce((sum, f) => sum + (parseFloat(f.descontos) || 0), 0);
  const getTotalBeneficios = () => funcionarios.reduce((sum, f) => sum + (parseFloat(f.beneficios) || 0), 0);

  return (
    <>
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Calculadora de Folha de Pagamento</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i>Adicionar Funcionário
        </Button>
      </div>

      {/* Seletor de Mês */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <label className="form-label">Mês de Cálculo</label>
              <Form.Control
                type="month"
                value={mesCalculo}
                onChange={(e) => setMesCalculo(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard de Estatísticas */}
      <div className="row mb-4">
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-primary">
                  <i className="fas fa-users text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{getTotalFuncionarios()}</span>
                  </h3>
                  <p className="mb-0">Total de Funcionários</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-success">
                  <i className="fas fa-dollar-sign text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{formatCurrency(getTotalSalarios())}</span>
                  </h3>
                  <p className="mb-0">Total Salários Brutos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-warning">
                  <i className="fas fa-minus-circle text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{formatCurrency(getTotalDescontos())}</span>
                  </h3>
                  <p className="mb-0">Total Descontos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-lg-6 col-sm-6">
          <div className="widget-stat card">
            <div className="card-body p-4">
              <div className="media ai-icon">
                <span className="mr-3 ai-icon bg-info">
                  <i className="fas fa-plus-circle text-white"></i>
                </span>
                <div className="media-body">
                  <h3 className="mb-0 text-black">
                    <span className="counter ml-0">{formatCurrency(getTotalBeneficios())}</span>
                  </h3>
                  <p className="mb-0">Total Benefícios</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabela de Funcionários */}
      <div className="card">
        <div className="card-header">
          <h4 className="card-title">Folha de Pagamento - {new Date(mesCalculo + '-01').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</h4>
        </div>
        <div className="card-body">
          <div className="w-100 table-responsive">
            <form onSubmit={handleEditFormSubmit}>
              <Table className="display w-100 dataTable">
                <thead>
                  <tr>
                    <th>Funcionário</th>
                    <th>Cargo</th>
                    <th>Tipo Contrato</th>
                    <th>Salário Base</th>
                    <th>Comissões</th>
                    <th>Bônus</th>
                    <th>Salário Bruto</th>
                    <th>Descontos</th>
                    <th>Benefícios</th>
                    <th>Salário Líquido</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {funcionarios.map((funcionario, index) => (
                    <tr key={index}>
                      {editContentId === funcionario.id ? (
                        // Modo de edição
                        <>
                          <td>
                            <Form.Control
                              type="text"
                              name="nome"
                              value={editFormData.nome}
                              onChange={handleEditFormChange}
                              required
                            />
                          </td>
                          <td>
                            <Form.Control
                              type="text"
                              name="cargo"
                              value={editFormData.cargo}
                              onChange={handleEditFormChange}
                              required
                            />
                          </td>
                          <td>
                            <Form.Select
                              name="tipoContrato"
                              value={editFormData.tipoContrato}
                              onChange={handleEditFormChange}
                              required
                            >
                              <option value="clt">CLT</option>
                              <option value="pj">PJ</option>
                              <option value="temporario">Temporário</option>
                            </Form.Select>
                          </td>
                          <td>
                            <Form.Control
                              type="number"
                              name="salarioBase"
                              value={editFormData.salarioBase}
                              onChange={handleEditFormChange}
                              step="0.01"
                              required
                            />
                          </td>
                          <td>
                            <Form.Control
                              type="number"
                              name="comissoes"
                              value={editFormData.comissoes}
                              onChange={handleEditFormChange}
                              step="0.01"
                            />
                          </td>
                          <td>
                            <Form.Control
                              type="number"
                              name="bonus"
                              value={editFormData.bonus}
                              onChange={handleEditFormChange}
                              step="0.01"
                            />
                          </td>
                          <td>
                            <strong>{formatCurrency(calcularSalarioBruto(editFormData))}</strong>
                          </td>
                          <td>
                            <Form.Control
                              type="number"
                              name="descontos"
                              value={editFormData.descontos}
                              onChange={handleEditFormChange}
                              step="0.01"
                            />
                          </td>
                          <td>
                            <Form.Control
                              type="number"
                              name="beneficios"
                              value={editFormData.beneficios}
                              onChange={handleEditFormChange}
                              step="0.01"
                            />
                          </td>
                          <td>
                            <strong>{formatCurrency(calcularSalarioLiquido(editFormData))}</strong>
                          </td>
                          <td>
                            <div className="d-flex">
                              <Button
                                type="submit"
                                className="btn btn-success shadow btn-xs sharp me-2"
                              >
                                <i className="fas fa-check"></i>
                              </Button>
                              <Button
                                className="btn btn-secondary shadow btn-xs sharp"
                                onClick={handleCancelClick}
                              >
                                <i className="fas fa-times"></i>
                              </Button>
                            </div>
                          </td>
                        </>
                      ) : (
                        // Modo de visualização
                        <>
                          <td>
                            <div>
                              <strong>{funcionario.nome}</strong>
                              <br />
                              <small className="text-muted">{funcionario.cargo}</small>
                            </div>
                          </td>
                          <td>{funcionario.cargo}</td>
                          <td>{getTipoContratoBadge(funcionario.tipoContrato)}</td>
                          <td>{formatCurrency(funcionario.salarioBase)}</td>
                          <td>{formatCurrency(funcionario.comissoes)}</td>
                          <td>{formatCurrency(funcionario.bonus)}</td>
                          <td>
                            <strong className="text-success">
                              {formatCurrency(calcularSalarioBruto(funcionario))}
                            </strong>
                          </td>
                          <td>
                            <span className="text-danger">
                              {formatCurrency(funcionario.descontos)}
                            </span>
                          </td>
                          <td>
                            <span className="text-info">
                              {formatCurrency(funcionario.beneficios)}
                            </span>
                          </td>
                          <td>
                            <strong className="text-primary">
                              {formatCurrency(calcularSalarioLiquido(funcionario))}
                            </strong>
                          </td>
                          <td>
                            <div className="d-flex">
                              <Button
                                className="btn btn-secondary shadow btn-xs sharp me-2"
                                onClick={(event) => handleEditClick(event, funcionario)}
                                title="Editar"
                              >
                                <i className="fas fa-pen"></i>
                              </Button>
                              <Button
                                className="btn btn-info shadow btn-xs sharp me-2"
                                onClick={() => setSelectedFuncionario(funcionario)}
                                title="Ver Detalhes"
                              >
                                <i className="fas fa-eye"></i>
                              </Button>
                              <Button
                                className="btn btn-danger shadow btn-xs sharp"
                                onClick={() => handleDeleteClick(funcionario.id)}
                                title="Excluir"
                              >
                                <i className="fa fa-trash"></i>
                              </Button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </form>
          </div>
        </div>
      </div>

      {/* Resumo da Folha */}
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">
                <i className="fas fa-calculator me-2"></i>
                Resumo da Folha
              </h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <p><strong>Total Salários Brutos:</strong></p>
                  <p><strong>Total Descontos:</strong></p>
                  <p><strong>Total Benefícios:</strong></p>
                  <p><strong>Total Salários Líquidos:</strong></p>
                </div>
                <div className="col-6 text-end">
                  <p className="text-success">{formatCurrency(getTotalSalarios())}</p>
                  <p className="text-danger">{formatCurrency(getTotalDescontos())}</p>
                  <p className="text-info">{formatCurrency(getTotalBeneficios())}</p>
                  <p className="text-primary">
                    {formatCurrency(funcionarios.reduce((sum, f) => sum + calcularSalarioLiquido(f), 0))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">
                <i className="fas fa-chart-pie me-2"></i>
                Distribuição por Tipo de Contrato
              </h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <p><strong>CLT:</strong></p>
                  <p><strong>PJ:</strong></p>
                  <p><strong>Temporário:</strong></p>
                </div>
                <div className="col-6 text-end">
                  <p>{funcionarios.filter(f => f.tipoContrato === 'clt').length}</p>
                  <p>{funcionarios.filter(f => f.tipoContrato === 'pj').length}</p>
                  <p>{funcionarios.filter(f => f.tipoContrato === 'temporario').length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal para novo funcionário */}
      <Modal className="modal fade" show={showModal} onHide={() => setShowModal(false)} size="lg">
        <div className="" role="document">
          <div className="">
            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h4 className="modal-title fs-20">Adicionar Funcionário</h4>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)} data-dismiss="modal">
                  <span></span>
                </button>
              </div>
              <div className="modal-body">
                <i className="flaticon-cancel-12 close" data-dismiss="modal"></i>
                <div className="add-contact-box">
                  <div className="add-contact-content">
                    <Row>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Nome *</label>
                          <div className="contact-name">
                            <Form.Control
                              type="text"
                              name="nome"
                              value={formData.nome}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Cargo *</label>
                          <div className="contact-name">
                            <Form.Control
                              type="text"
                              name="cargo"
                              value={formData.cargo}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>
                    
                    <Row>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Tipo de Contrato *</label>
                          <div className="contact-name">
                            <Form.Select
                              name="tipoContrato"
                              value={formData.tipoContrato}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="clt">CLT</option>
                              <option value="pj">PJ</option>
                              <option value="temporario">Temporário</option>
                            </Form.Select>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Salário Base *</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="salarioBase"
                              value={formData.salarioBase}
                              onChange={handleInputChange}
                              step="0.01"
                              placeholder="0.00"
                              required
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Horas Trabalhadas</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="horasTrabalhadas"
                              value={formData.horasTrabalhadas}
                              onChange={handleInputChange}
                              placeholder="176"
                            />
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Dias Trabalhados</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="diasTrabalhados"
                              value={formData.diasTrabalhados}
                              onChange={handleInputChange}
                              placeholder="22"
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Comissões</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="comissoes"
                              value={formData.comissoes}
                              onChange={handleInputChange}
                              step="0.01"
                              placeholder="0.00"
                            />
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Bônus</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="bonus"
                              value={formData.bonus}
                              onChange={handleInputChange}
                              step="0.01"
                              placeholder="0.00"
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Descontos</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="descontos"
                              value={formData.descontos}
                              onChange={handleInputChange}
                              step="0.01"
                              placeholder="0.00"
                            />
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group mb-3">
                          <label className="text-black font-w500">Benefícios</label>
                          <div className="contact-name">
                            <Form.Control
                              type="number"
                              name="beneficios"
                              value={formData.beneficios}
                              onChange={handleInputChange}
                              step="0.01"
                              placeholder="0.00"
                            />
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <div className="form-group mb-3">
                      <label className="text-black font-w500">Observações</label>
                      <div className="contact-name">
                        <Form.Control
                          as="textarea"
                          rows={3}
                          name="observacoes"
                          value={formData.observacoes}
                          onChange={handleInputChange}
                          placeholder="Observações sobre o funcionário..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">Adicionar Funcionário</button>   
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-danger">
                  <i className="flaticon-delete-1"></i> Cancelar
                </button>      
              </div>
            </form>
          </div>
        </div>
      </Modal>

      {/* Modal de detalhes do funcionário */}
      <Modal show={selectedFuncionario !== null} onHide={() => setSelectedFuncionario(null)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Detalhes do Funcionário</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedFuncionario && (
            <div className="funcionario-details">
              <Row>
                <Col md={6}>
                  <h6>Informações Pessoais</h6>
                  <p><strong>Nome:</strong> {selectedFuncionario.nome}</p>
                  <p><strong>Cargo:</strong> {selectedFuncionario.cargo}</p>
                  <p><strong>Tipo de Contrato:</strong> {getTipoContratoBadge(selectedFuncionario.tipoContrato)}</p>
                </Col>
                <Col md={6}>
                  <h6>Informações Trabalhistas</h6>
                  <p><strong>Horas Trabalhadas:</strong> {selectedFuncionario.horasTrabalhadas || 'Não informado'}</p>
                  <p><strong>Dias Trabalhados:</strong> {selectedFuncionario.diasTrabalhados || 'Não informado'}</p>
                  <p><strong>Mês de Cálculo:</strong> {selectedFuncionario.mesCalculo}</p>
                </Col>
              </Row>
              <Row className="mt-3">
                <Col md={6}>
                  <h6>Remuneração</h6>
                  <p><strong>Salário Base:</strong> {formatCurrency(selectedFuncionario.salarioBase)}</p>
                  <p><strong>Comissões:</strong> {formatCurrency(selectedFuncionario.comissoes)}</p>
                  <p><strong>Bônus:</strong> {formatCurrency(selectedFuncionario.bonus)}</p>
                  <p><strong>Salário Bruto:</strong> {formatCurrency(calcularSalarioBruto(selectedFuncionario))}</p>
                </Col>
                <Col md={6}>
                  <h6>Descontos e Benefícios</h6>
                  <p><strong>Descontos:</strong> {formatCurrency(selectedFuncionario.descontos)}</p>
                  <p><strong>Benefícios:</strong> {formatCurrency(selectedFuncionario.beneficios)}</p>
                  <p><strong>Salário Líquido:</strong> {formatCurrency(calcularSalarioLiquido(selectedFuncionario))}</p>
                </Col>
              </Row>
              {selectedFuncionario.observacoes && (
                <Row className="mt-3">
                  <Col md={12}>
                    <h6>Observações</h6>
                    <p>{selectedFuncionario.observacoes}</p>
                  </Col>
                </Row>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedFuncionario(null)}>
            Fechar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default FolhaPagamento;

