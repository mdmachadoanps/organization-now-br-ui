import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from "../../../context/ThemeContext";
import DashboardStats from './DashboardStats';
import "../../../css/dashboard-stats.css";

const Home = () => {
	const { changeBackground } = useContext(ThemeContext);
	
	useEffect(() => {
		changeBackground({ value: "light", label: "Light" });
	}, []);
	
	return (
		<>
			{/* Header do Dashboard */}
			<div className="row mb-4">
				<div className="col-12">
					<div className="d-flex justify-content-between align-items-center">
						<div>
							<h1 className="h2 mb-1">Dashboard</h1>
							<p className="text-muted mb-0">Bem-vindo ao Organization Now BR - Sistema de Gestão de Equipes</p>
						</div>
						<div className="d-flex gap-2">
							<Link to="/agendamentos" className="btn btn-primary">
								<i className="fas fa-calendar-plus me-2"></i>
								Novo Agendamento
							</Link>
							<Link to="/equipes" className="btn btn-outline-primary">
								<i className="fas fa-users me-2"></i>
								Gerenciar Equipes
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Estatísticas Principais */}
			<DashboardStats />

			{/* Ações Rápidas */}
			<div className="row mb-4">
				<div className="col-12">
					<div className="card">
						<div className="card-header">
							<h5 className="mb-0">
								<i className="fas fa-bolt me-2 text-warning"></i>
								Ações Rápidas
							</h5>
						</div>
						<div className="card-body">
							<div className="row">
								<div className="col-lg-3 col-md-6 mb-3">
									<Link to="/agendamentos" className="quick-action-card">
										<div className="quick-action-icon bg-primary">
											<i className="fas fa-calendar-check"></i>
										</div>
										<h6>Agendamentos</h6>
										<p className="text-muted small">Gerenciar agenda e horários</p>
									</Link>
								</div>
								<div className="col-lg-3 col-md-6 mb-3">
									<Link to="/equipes" className="quick-action-card">
										<div className="quick-action-icon bg-success">
											<i className="fas fa-users"></i>
										</div>
										<h6>Equipes</h6>
										<p className="text-muted small">Organizar e gerenciar equipes</p>
									</Link>
								</div>
								<div className="col-lg-3 col-md-6 mb-3">
									<Link to="/clientes" className="quick-action-card">
										<div className="quick-action-icon bg-info">
											<i className="fas fa-user-friends"></i>
										</div>
										<h6>Clientes</h6>
										<p className="text-muted small">Cadastro e histórico de clientes</p>
									</Link>
								</div>
								<div className="col-lg-3 col-md-6 mb-3">
									<Link to="/financeiro" className="quick-action-card">
										<div className="quick-action-icon bg-warning">
											<i className="fas fa-chart-line"></i>
										</div>
										<h6>Financeiro</h6>
										<p className="text-muted small">Controle financeiro e relatórios</p>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Resumo do Dia */}
			<div className="row">
				<div className="col-lg-8 mb-4">
					<div className="card">
						<div className="card-header">
							<h5 className="mb-0">
								<i className="fas fa-calendar-day me-2 text-primary"></i>
								Resumo do Dia
							</h5>
						</div>
						<div className="card-body">
							<div className="day-summary">
								<div className="summary-item">
									<div className="summary-icon bg-success">
										<i className="fas fa-check-circle"></i>
									</div>
									<div className="summary-content">
										<h6>Serviços Concluídos</h6>
										<p className="mb-0">12 serviços foram concluídos com sucesso hoje</p>
									</div>
									<div className="summary-number">
										<span className="badge bg-success fs-6">12</span>
									</div>
								</div>
								
								<div className="summary-item">
									<div className="summary-icon bg-warning">
										<i className="fas fa-clock"></i>
									</div>
									<div className="summary-content">
										<h6>Em Andamento</h6>
										<p className="mb-0">5 serviços estão sendo executados neste momento</p>
									</div>
									<div className="summary-number">
										<span className="badge bg-warning fs-6">5</span>
									</div>
								</div>
								
								<div className="summary-item">
									<div className="summary-icon bg-info">
										<i className="fas fa-calendar-plus"></i>
									</div>
									<div className="summary-content">
										<h6>Novos Agendamentos</h6>
										<p className="mb-0">8 novos agendamentos foram criados hoje</p>
									</div>
									<div className="summary-number">
										<span className="badge bg-info fs-6">8</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<div className="col-lg-4 mb-4">
					<div className="card">
						<div className="card-header">
							<h5 className="mb-0">
								<i className="fas fa-bell me-2 text-warning"></i>
								Notificações Recentes
							</h5>
						</div>
						<div className="card-body">
							<div className="notifications-list">
								<div className="notification-item">
									<div className="notification-icon bg-primary">
										<i className="fas fa-user-plus"></i>
									</div>
									<div className="notification-content">
										<p className="mb-1"><strong>Novo cliente cadastrado</strong></p>
										<small className="text-muted">João Silva foi adicionado ao sistema</small>
										<small className="text-muted d-block">Há 2 horas</small>
									</div>
								</div>
								
								<div className="notification-item">
									<div className="notification-icon bg-success">
										<i className="fas fa-check"></i>
									</div>
									<div className="notification-content">
										<p className="mb-1"><strong>Serviço concluído</strong></p>
										<small className="text-muted">Limpeza residencial - Maria Santos</small>
										<small className="text-muted d-block">Há 1 hora</small>
									</div>
								</div>
								
								<div className="notification-item">
									<div className="notification-icon bg-warning">
										<i className="fas fa-exclamation-triangle"></i>
									</div>
									<div className="notification-content">
										<p className="mb-1"><strong>Equipe atrasada</strong></p>
										<small className="text-muted">Equipe B está 15 min atrasada</small>
										<small className="text-muted d-block">Há 30 min</small>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Home;
