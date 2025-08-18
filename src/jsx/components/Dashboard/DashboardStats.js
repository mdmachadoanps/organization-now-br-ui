import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';

const DashboardStats = () => {
  // Mock data para estatísticas
  const stats = {
    equipes: {
      total: 4,
      ativas: 3,
      inativas: 1,
      percentual: 75
    },
    agendamentos: {
      hoje: 12,
      semana: 45,
      mes: 180,
      pendentes: 8
    },
    financeiro: {
      recebido: 15420.50,
      pendente: 3250.00,
      total: 18670.50,
      crescimento: 12.5
    },
    clientes: {
      total: 156,
      ativos: 142,
      novos: 14,
      satisfacao: 4.8
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return '#28a745';
      case 'warning': return '#ffc107';
      case 'danger': return '#dc3545';
      case 'info': return '#17a2b8';
      default: return '#6c757d';
    }
  };

  return (
    <div className="dashboard-stats">
      {/* Estatísticas Principais */}
      <Row className="mb-4">
        <Col lg={3} md={6} className="mb-3">
          <Card className="stat-card stat-equipes">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stats.equipes.total}</h3>
                <p className="stat-label">Equipes Ativas</p>
                <div className="stat-progress">
                  <div 
                    className="stat-progress-bar" 
                    style={{ 
                      width: `${stats.equipes.percentual}%`,
                      backgroundColor: getStatusColor('success')
                    }}
                  ></div>
                </div>
                <small className="stat-detail">
                  {stats.equipes.ativas} ativas • {stats.equipes.inativas} inativas
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} className="mb-3">
          <Card className="stat-card stat-agendamentos">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stats.agendamentos.hoje}</h3>
                <p className="stat-label">Agendamentos Hoje</p>
                <div className="stat-progress">
                  <div 
                    className="stat-progress-bar" 
                    style={{ 
                      width: `${(stats.agendamentos.hoje / 20) * 100}%`,
                      backgroundColor: getStatusColor('info')
                    }}
                  ></div>
                </div>
                <small className="stat-detail">
                  {stats.agendamentos.pendentes} pendentes • {stats.agendamentos.semana} esta semana
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} className="mb-3">
          <Card className="stat-card stat-financeiro">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">
                  R$ {stats.financeiro.recebido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </h3>
                <p className="stat-label">Recebido Este Mês</p>
                <div className="stat-progress">
                  <div 
                    className="stat-progress-bar" 
                    style={{ 
                      width: `${(stats.financeiro.recebido / stats.financeiro.total) * 100}%`,
                      backgroundColor: getStatusColor('success')
                    }}
                  ></div>
                </div>
                <small className="stat-detail">
                  +{stats.financeiro.crescimento}% vs mês anterior
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} className="mb-3">
          <Card className="stat-card stat-clientes">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stats.clientes.total}</h3>
                <p className="stat-label">Total de Clientes</p>
                <div className="stat-progress">
                  <div 
                    className="stat-progress-bar" 
                    style={{ 
                      width: `${(stats.clientes.ativos / stats.clientes.total) * 100}%`,
                      backgroundColor: getStatusColor('info')
                    }}
                  ></div>
                </div>
                <small className="stat-detail">
                  {stats.clientes.ativos} ativos • {stats.clientes.novos} novos
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Métricas Secundárias */}
      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card className="metric-card">
            <Card.Header>
              <h6 className="mb-0">
                <i className="fas fa-clock me-2"></i>
                Status das Equipes
              </h6>
            </Card.Header>
            <Card.Body>
              <div className="team-status">
                <div className="team-status-item">
                  <div className="team-status-indicator online"></div>
                  <span>Equipe A - Manhã</span>
                  <small className="text-success">Online</small>
                </div>
                <div className="team-status-item">
                  <div className="team-status-indicator online"></div>
                  <span>Equipe B - Tarde</span>
                  <small className="text-success">Online</small>
                </div>
                <div className="team-status-item">
                  <div className="team-status-indicator offline"></div>
                  <span>Equipe C - Noite</span>
                  <small className="text-muted">Offline</small>
                </div>
                <div className="team-status-item">
                  <div className="team-status-indicator busy"></div>
                  <span>Equipe D - Plantão</span>
                  <small className="text-warning">Ocupada</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} className="mb-3">
          <Card className="metric-card">
            <Card.Header>
              <h6 className="mb-0">
                <i className="fas fa-chart-line me-2"></i>
                Produtividade da Semana
              </h6>
            </Card.Header>
            <Card.Body>
              <div className="productivity-chart">
                <div className="productivity-day">
                  <span>Seg</span>
                  <div className="productivity-bar">
                    <div className="productivity-fill" style={{ height: '80%' }}></div>
                  </div>
                  <small>80%</small>
                </div>
                <div className="productivity-day">
                  <span>Ter</span>
                  <div className="productivity-bar">
                    <div className="productivity-fill" style={{ height: '95%' }}></div>
                  </div>
                  <small>95%</small>
                </div>
                <div className="productivity-day">
                  <span>Qua</span>
                  <div className="productivity-bar">
                    <div className="productivity-fill" style={{ height: '70%' }}></div>
                  </div>
                  <small>70%</small>
                </div>
                <div className="productivity-day">
                  <span>Qui</span>
                  <div className="productivity-bar">
                    <div className="productivity-fill" style={{ height: '90%' }}></div>
                  </div>
                  <small>90%</small>
                </div>
                <div className="productivity-day">
                  <span>Sex</span>
                  <div className="productivity-bar">
                    <div className="productivity-fill" style={{ height: '85%' }}></div>
                  </div>
                  <small>85%</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Alertas e Notificações */}
      <Row>
        <Col lg={12}>
          <Card className="alert-card">
            <Card.Header>
              <h6 className="mb-0">
                <i className="fas fa-exclamation-triangle me-2 text-warning"></i>
                Alertas e Notificações
              </h6>
            </Card.Header>
            <Card.Body>
              <div className="alerts-list">
                <div className="alert-item alert-warning">
                  <i className="fas fa-exclamation-triangle alert-icon"></i>
                  <div className="alert-content">
                    <strong>8 agendamentos pendentes</strong> para hoje
                    <small>Requerem confirmação da equipe</small>
                  </div>
                  <button className="btn btn-sm btn-outline-warning">Ver</button>
                </div>
                
                <div className="alert-item alert-info">
                  <i className="fas fa-clock alert-icon"></i>
                  <div className="alert-content">
                    <strong>Equipe C</strong> inicia turno em 30 min
                    <small>Preparar equipamentos e materiais</small>
                  </div>
                  <button className="btn btn-sm btn-outline-info">Preparar</button>
                </div>
                
                <div className="alert-item alert-success">
                  <i className="fas fa-check-circle alert-icon"></i>
                  <div className="alert-content">
                    <strong>12 serviços concluídos</strong> hoje
                    <small>Meta diária atingida com sucesso</small>
                  </div>
                  <button className="btn btn-sm btn-outline-success">Celebrar</button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardStats;
