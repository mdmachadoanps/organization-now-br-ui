import React, { useEffect, useRef } from 'react';
import { Modal, Button, Row, Col, Card } from 'react-bootstrap';
import '../../css/mapa-rota.css';

const MapaRota = ({ show, onHide, agendamento, enderecoCliente, clientes }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const directionsService = useRef(null);
  const directionsRenderer = useRef(null);

  useEffect(() => {
    if (show && window.google && mapRef.current) {
      initializeMap();
    }
  }, [show, enderecoCliente]);

  const initializeMap = () => {
    // Coordenadas padrão (São Paulo, Brasil)
    const defaultCenter = { lat: -23.5505, lng: -46.6333 };
    
    // Criar mapa
    mapInstance.current = new window.google.maps.Map(mapRef.current, {
      zoom: 12,
      center: defaultCenter,
      mapTypeId: window.google.maps.MapTypeId.ROADMAP,
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }]
        }
      ]
    });

    // Inicializar serviços do Google Maps
    directionsService.current = new window.google.maps.DirectionsService();
    directionsRenderer.current = new window.google.maps.DirectionsRenderer({
      suppressMarkers: false,
      polylineOptions: {
        strokeColor: '#007bff',
        strokeWeight: 4
      }
    });

    directionsRenderer.current.setMap(mapInstance.current);

    // Se temos um endereço, calcular rota
    if (enderecoCliente) {
      calculateRoute();
    }
  };

  const calculateRoute = () => {
    if (!directionsService.current || !directionsRenderer.current) return;

    // Coordenadas de origem (pode ser a sede da empresa)
    const origin = { lat: -23.5505, lng: -46.6333 }; // São Paulo
    
    // Coordenadas de destino (endereço do cliente)
    const destination = enderecoCliente.coordenadas || { lat: -23.5505, lng: -46.6333 };

    const request = {
      origin: origin,
      destination: destination,
      travelMode: window.google.maps.TravelMode.DRIVING,
      unitSystem: window.google.maps.UnitSystem.METRIC
    };

    directionsService.current.route(request, (result, status) => {
      if (status === 'OK') {
        directionsRenderer.current.setDirections(result);
        
        // Centralizar mapa na rota
        const bounds = new window.google.maps.LatLngBounds();
        result.routes[0].legs.forEach(leg => {
          bounds.extend(leg.start_location);
          bounds.extend(leg.end_location);
        });
        mapInstance.current.fitBounds(bounds);
      }
    });
  };

  const getClienteById = (clienteId) => {
    return clientes?.find(cliente => cliente.id === clienteId);
  };

  const getEnderecoFormatado = () => {
    if (!enderecoCliente) return "Endereço não informado";
    
    const { logradouro, numero, complemento, bairro, cidade, estado, cep } = enderecoCliente;
    let endereco = `${logradouro}, ${numero}`;
    if (complemento) endereco += ` - ${complemento}`;
    endereco += `, ${bairro}, ${cidade} - ${estado}, CEP: ${cep}`;
    
    return endereco;
  };

  const getTempoEstimado = () => {
    if (!directionsRenderer.current || !directionsRenderer.current.getDirections()) return null;
    
    const route = directionsRenderer.current.getDirections();
    if (route && route.routes && route.routes[0]) {
      const leg = route.routes[0].legs[0];
      return {
        duration: leg.duration.text,
        distance: leg.distance.text
      };
    }
    return null;
  };

  const abrirNoGoogleMaps = () => {
    if (!enderecoCliente) return;
    
    const endereco = encodeURIComponent(getEnderecoFormatado());
    const url = `https://www.google.com/maps/dir/?api=1&destination=${endereco}`;
    window.open(url, '_blank');
  };

  const abrirNoWaze = () => {
    if (!enderecoCliente) return;
    
    const endereco = encodeURIComponent(getEnderecoFormatado());
    const url = `https://waze.com/ul?q=${endereco}&navigate=yes`;
    window.open(url, '_blank');
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" centered className="mapa-rota-modal">
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fas fa-map-marker-alt me-2 text-primary"></i>
          Rota para {agendamento ? getClienteById(agendamento.clienteId)?.nome : 'Cliente'}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        <Row>
          <Col lg={8}>
            <div 
              ref={mapRef} 
              className="mapa-container"
              style={{ 
                width: '100%', 
                height: '500px'
              }}
            />
          </Col>
          
          <Col lg={4}>
            <Card className="info-card">
              <Card.Header>
                <h6 className="mb-0">
                  <i className="fas fa-info-circle me-2"></i>
                  Informações da Rota
                </h6>
              </Card.Header>
              <Card.Body>
                <div className="cliente-info mb-3">
                  <h6>Cliente</h6>
                  <p className="mb-1"><strong>{agendamento ? getClienteById(agendamento.clienteId)?.nome : 'N/A'}</strong></p>
                  <p className="mb-1 text-muted small">{agendamento ? getClienteById(agendamento.clienteId)?.email : 'N/A'}</p>
                  <p className="mb-1 text-muted small">{agendamento ? getClienteById(agendamento.clienteId)?.telefone : 'N/A'}</p>
                </div>

                <div className="cliente-info mb-3">
                  <h6>Endereço</h6>
                  <p className="mb-2 small endereco-text">{getEnderecoFormatado()}</p>
                </div>

                <div className="cliente-info mb-3">
                  <h6>Agendamento</h6>
                  <p className="mb-1">
                    <i className="fas fa-calendar me-2"></i>
                    {agendamento?.data} às {agendamento?.horario}
                  </p>
                  <p className="mb-1">
                    <i className="fas fa-tag me-2"></i>
                    {agendamento?.servico}
                  </p>
                  <p className="mb-1">
                    <i className="fas fa-users me-2"></i>
                    {agendamento?.equipe}
                  </p>
                </div>

                {getTempoEstimado() && (
                  <div className="rota-info">
                    <h6>Rota</h6>
                    <p className="mb-1">
                      <i className="fas fa-clock me-2"></i>
                      Tempo estimado: <strong>{getTempoEstimado().duration}</strong>
                    </p>
                    <p className="mb-1">
                      <i className="fas fa-road me-2"></i>
                      Distância: <strong>{getTempoEstimado().distance}</strong>
                    </p>
                  </div>
                )}

                <div className="nav-buttons d-grid gap-2">
                  <Button 
                    variant="outline-primary" 
                    onClick={abrirNoGoogleMaps}
                    className="mb-2"
                  >
                    <i className="fab fa-google me-2"></i>
                    Abrir no Google Maps
                  </Button>
                  
                  <Button 
                    variant="outline-success" 
                    onClick={abrirNoWaze}
                    className="mb-2"
                  >
                    <i className="fas fa-car me-2"></i>
                    Abrir no Waze
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Modal.Body>
      
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Fechar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default MapaRota;
