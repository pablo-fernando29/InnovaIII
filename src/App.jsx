import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Search, Bell, User, Home, FileText, TrendingUp, Settings, LogOut, ChevronRight, AlertCircle, CheckCircle, Clock, Building2 } from 'lucide-react';

const ContractorManagementSystem = () => {
  const [currentView, setCurrentView] = useState('login');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContractor, setSelectedContractor] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [contractorsData, setContractorsData] = useState([
    {
      id: 1,
      name: 'Minera Norte S.A.',
      rut: '76.123.456-7',
      score: 94.5,
      status: 'approved',
      category: 'Explotación Minera',
      workers: 245,
      contracts: 12,
      compliance: 98,
      certifications: ['ISO 9001', 'ISO 14001', 'OHSAS 18001'],
      lastEval: '2025-09-15',
      riskLevel: 'low',
      tasks: [
        {
          id: 't1',
          name: 'Extracción de Mineral',
          metrics: [
            { name: 'Toneladas extraídas', value: '12,450', unit: 'ton' },
            { name: 'Tiempo operación', value: '22', unit: 'días' },
            { name: 'Eficiencia operacional', value: '94', unit: '%' },
            { name: 'Disponibilidad equipos', value: '96.5', unit: '%' },
            { name: 'Utilización flota', value: '88', unit: '%' },
            { name: 'Costo por tonelada', value: '$12.30', unit: '' },
            { name: 'Incidentes seguridad', value: '0', unit: '' },
            { name: 'Días sin accidentes', value: '245', unit: '' },
            { name: 'Cumplimiento plan', value: '102', unit: '%' },
            { name: 'Horas hombre trabajadas', value: '5,280', unit: 'hrs' },
            { name: 'Tasa de ausentismo', value: '1.2', unit: '%' },
            { name: 'Productividad por turno', value: '566', unit: 'ton' }
          ]
        },
        {
          id: 't2',
          name: 'Perforación y Tronadura',
          metrics: [
            { name: 'Metros perforados', value: '3,200', unit: 'm' },
            { name: 'Tronaduras realizadas', value: '8', unit: '' },
            { name: 'Fragmentación promedio', value: '85', unit: '%' },
            { name: 'Cumplimiento protocolos', value: '98', unit: '%' },
            { name: 'Factor de carga', value: '0.45', unit: 'kg/ton' },
            { name: 'Metros por guardia', value: '145', unit: 'm' },
            { name: 'Precisión perforación', value: '97', unit: '%' },
            { name: 'Material volado', value: '18,500', unit: 'ton' },
            { name: 'Vibraciones', value: '3.2', unit: 'mm/s' },
            { name: 'Proyecciones', value: '0', unit: '' },
            { name: 'Consumo explosivos', value: '2,450', unit: 'kg' },
            { name: 'Eficiencia energética', value: '92', unit: '%' }
          ]
        },
        {
          id: 't3',
          name: 'Carguío y Transporte Interno',
          metrics: [
            { name: 'Ciclos completados', value: '1,245', unit: '' },
            { name: 'Tiempo ciclo promedio', value: '18.5', unit: 'min' },
            { name: 'Factor de llenado', value: '94', unit: '%' },
            { name: 'Disponibilidad física', value: '95', unit: '%' },
            { name: 'Utilización efectiva', value: '87', unit: '%' },
            { name: 'Ton-km transportadas', value: '245,000', unit: '' },
            { name: 'Consumo combustible', value: '8,450', unit: 'L' },
            { name: 'Eficiencia l/ton', value: '0.68', unit: 'L/ton' },
            { name: 'Tiempos muertos', value: '4.2', unit: '%' },
            { name: 'Mantenciones realizadas', value: '12', unit: '' },
            { name: 'Fallas operacionales', value: '2', unit: '' },
            { name: 'Cumplimiento rutas', value: '99', unit: '%' }
          ]
        }
      ]
    },
    {
      id: 2,
      name: 'Constructora Los Andes Ltda.',
      rut: '77.234.567-8',
      score: 87.3,
      status: 'approved',
      category: 'Construcción',
      workers: 180,
      contracts: 8,
      compliance: 95,
      certifications: ['ISO 9001', 'ISO 45001'],
      lastEval: '2025-08-22',
      riskLevel: 'low',
      tasks: [
        {
          id: 't1',
          name: 'Construcción de Caminos',
          metrics: [
            { name: 'Kilómetros construidos', value: '15.2', unit: 'km' },
            { name: 'Tiempo de ejecución', value: '45', unit: 'días' },
            { name: 'Calidad de pavimento', value: '92', unit: '%' },
            { name: 'Cumplimiento de plazos', value: '97', unit: '%' },
            { name: 'Espesor promedio', value: '18.5', unit: 'cm' },
            { name: 'Densidad alcanzada', value: '98.2', unit: '%' },
            { name: 'M³ de hormigón', value: '2,850', unit: 'm³' },
            { name: 'Ton de asfalto', value: '3,420', unit: 'ton' },
            { name: 'Desviación presupuesto', value: '-2.3', unit: '%' },
            { name: 'Rendimiento diario', value: '338', unit: 'm/día' },
            { name: 'Personal empleado', value: '45', unit: '' },
            { name: 'Horas extras', value: '120', unit: 'hrs' },
            { name: 'Accidentes laborales', value: '0', unit: '' },
            { name: 'Inspecciones aprobadas', value: '28/28', unit: '' },
            { name: 'Reprocesos', value: '1.5', unit: '%' },
            { name: 'Satisfacción cliente', value: '9.2/10', unit: '' }
          ]
        },
        {
          id: 't2',
          name: 'Obras Civiles',
          metrics: [
            { name: 'Estructuras completadas', value: '3', unit: '' },
            { name: 'M² construidos', value: '2,400', unit: 'm²' },
            { name: 'Calidad de terminaciones', value: '89', unit: '%' },
            { name: 'Seguridad en obra', value: '95', unit: '%' },
            { name: 'Resistencia hormigón', value: '32.5', unit: 'MPa' },
            { name: 'Cumplimiento especif.', value: '94', unit: '%' },
            { name: 'Ton de acero instalado', value: '125', unit: 'ton' },
            { name: 'M³ de excavación', value: '1,850', unit: 'm³' },
            { name: 'Avance físico', value: '98', unit: '%' },
            { name: 'Avance financiero', value: '96', unit: '%' },
            { name: 'Pruebas de calidad', value: '45/47', unit: '' },
            { name: 'No conformidades', value: '3', unit: '' },
            { name: 'Capacitación personal', value: '180', unit: 'hrs' },
            { name: 'Uso EPP', value: '100', unit: '%' },
            { name: 'Gestión de residuos', value: '92', unit: '%' },
            { name: 'Cumplimiento ambiental', value: '96', unit: '%' }
          ]
        },
        {
          id: 't3',
          name: 'Instalaciones Eléctricas',
          metrics: [
            { name: 'Puntos instalados', value: '450', unit: '' },
            { name: 'Metros de cableado', value: '8,200', unit: 'm' },
            { name: 'Tableros montados', value: '12', unit: '' },
            { name: 'Pruebas eléctricas OK', value: '448/450', unit: '' },
            { name: 'Tiempo instalación', value: '18', unit: 'días' },
            { name: 'Certificaciones', value: '100', unit: '%' },
            { name: 'Eficiencia energética', value: 'A+', unit: '' },
            { name: 'Fallas post-instalación', value: '2', unit: '' },
            { name: 'Garantías emitidas', value: '12', unit: '' },
            { name: 'Mantenimientos prev.', value: '3', unit: '' },
            { name: 'Personal certificado', value: '15/15', unit: '' },
            { name: 'Cumplimiento normas', value: '100', unit: '%' }
          ]
        }
      ]
    },
    {
      id: 3,
      name: 'Servicios Industriales SA',
      rut: '78.345.678-9',
      score: 72.8,
      status: 'observation',
      category: 'Mantenimiento',
      workers: 95,
      contracts: 5,
      compliance: 88,
      certifications: ['ISO 9001'],
      lastEval: '2025-10-01',
      riskLevel: 'medium',
      tasks: [
        {
          id: 't1',
          name: 'Mantenimiento Preventivo',
          metrics: [
            { name: 'Equipos mantenidos', value: '45', unit: '' },
            { name: 'Horas de trabajo', value: '320', unit: 'hrs' },
            { name: 'Eficiencia ejecución', value: '82', unit: '%' },
            { name: 'Repuestos utilizados', value: '128', unit: '' },
            { name: 'Plan cumplido', value: '94', unit: '%' },
            { name: 'OT completadas', value: '87/92', unit: '' },
            { name: 'Tiempo promedio OT', value: '3.7', unit: 'hrs' },
            { name: 'Backlog', value: '5', unit: 'OT' },
            { name: 'MTBF promedio', value: '450', unit: 'hrs' },
            { name: 'MTTR promedio', value: '2.8', unit: 'hrs' },
            { name: 'Costo mantenimiento', value: '$45,200', unit: '' },
            { name: 'Ahorro vs correctivo', value: '35', unit: '%' },
            { name: 'Personal técnico', value: '12', unit: '' },
            { name: 'Certificaciones vigentes', value: '12/12', unit: '' },
            { name: 'Disponibilidad equipos', value: '96.5', unit: '%' },
            { name: 'Satisfacción usuarios', value: '8.9/10', unit: '' }
          ]
        },
        {
          id: 't2',
          name: 'Mantenimiento Correctivo',
          metrics: [
            { name: 'Reparaciones realizadas', value: '23', unit: '' },
            { name: 'Tiempo promedio respuesta', value: '4.5', unit: 'hrs' },
            { name: 'Tasa de resolución', value: '87', unit: '%' },
            { name: 'Disponibilidad equipos', value: '91', unit: '%' },
            { name: 'Llamados atendidos', value: '45', unit: '' },
            { name: 'SLA cumplido', value: '92', unit: '%' },
            { name: 'Primera resolución', value: '78', unit: '%' },
            { name: 'Reincidencias', value: '8', unit: '%' },
            { name: 'Tiempo inactividad', value: '125', unit: 'hrs' },
            { name: 'Costo por reparación', value: '$1,850', unit: '' },
            { name: 'Repuestos emergencia', value: '45', unit: '' },
            { name: 'Horas extras', value: '85', unit: 'hrs' },
            { name: 'Diagnóstico certero', value: '94', unit: '%' },
            { name: 'Garantías aplicadas', value: '15', unit: '' },
            { name: 'Stock de repuestos', value: '95', unit: '%' },
            { name: 'Satisfacción servicio', value: '8.5/10', unit: '' }
          ]
        },
        {
          id: 't3',
          name: 'Inspecciones y Calibraciones',
          metrics: [
            { name: 'Inspecciones realizadas', value: '68', unit: '' },
            { name: 'Calibraciones ejecutadas', value: '34', unit: '' },
            { name: 'Equipos certificados', value: '89', unit: '' },
            { name: 'Hallazgos críticos', value: '3', unit: '' },
            { name: 'Hallazgos menores', value: '12', unit: '' },
            { name: 'Tasa de aprobación', value: '96', unit: '%' },
            { name: 'Precisión mediciones', value: '99.2', unit: '%' },
            { name: 'Protocolos seguidos', value: '100', unit: '%' },
            { name: 'Documentación entregada', value: '68/68', unit: '' },
            { name: 'Tiempo promedio insp.', value: '2.5', unit: 'hrs' },
            { name: 'Re-inspecciones', value: '4', unit: '' },
            { name: 'Cumplimiento normativo', value: '100', unit: '%' }
          ]
        }
      ]
    },
    {
      id: 4,
      name: 'Transportes Mineros Ltda.',
      rut: '79.456.789-0',
      score: 56.2,
      status: 'rejected',
      category: 'Transporte',
      workers: 120,
      contracts: 3,
      compliance: 75,
      certifications: [],
      lastEval: '2025-09-28',
      riskLevel: 'high',
      tasks: [
        {
          id: 't1',
          name: 'Buses de Acercamiento',
          metrics: [
            { name: 'Distancia recorrida', value: '8,450', unit: 'km' },
            { name: 'Ruta principal', value: 'La Serena - Mina Norte', unit: '' },
            { name: 'Tiempo promedio viaje', value: '45', unit: 'min' },
            { name: 'Viajes realizados', value: '180', unit: '' },
            { name: 'Pasajeros transportados', value: '5,400', unit: '' },
            { name: 'Ocupación promedio', value: '85', unit: '%' },
            { name: 'Puntualidad', value: '78', unit: '%' },
            { name: 'Mantenimientos realizados', value: '6', unit: '' },
            { name: 'Tiempo promedio mantención', value: '4', unit: 'hrs' },
            { name: 'Consumo combustible', value: '2,850', unit: 'L' },
            { name: 'Km por litro', value: '2.97', unit: 'km/L' },
            { name: 'Revisiones técnicas', value: '3/3', unit: '' },
            { name: 'Neumáticos cambiados', value: '8', unit: '' },
            { name: 'Fallas mecánicas', value: '2', unit: '' },
            { name: 'Incidentes de tránsito', value: '0', unit: '' },
            { name: 'Quejas pasajeros', value: '4', unit: '' },
            { name: 'Limpieza y sanitización', value: '95', unit: '%' },
            { name: 'Estado general vehículos', value: '88', unit: '%' },
            { name: 'Conductores certificados', value: '6/6', unit: '' },
            { name: 'Horas capacitación', value: '48', unit: 'hrs' }
          ]
        },
        {
          id: 't2',
          name: 'Camionetas 4x4',
          metrics: [
            { name: 'Distancia recorrida', value: '12,300', unit: 'km' },
            { name: 'Rutas principales', value: 'Múltiples faenas', unit: '' },
            { name: 'Tiempo promedio viaje', value: '30', unit: 'min' },
            { name: 'Viajes realizados', value: '420', unit: '' },
            { name: 'Pasajeros movilizados', value: '1,680', unit: '' },
            { name: 'Disponibilidad flota', value: '82', unit: '%' },
            { name: 'Mantenimientos', value: '8', unit: '' },
            { name: 'Consumo combustible', value: '1,540', unit: 'L' },
            { name: 'Rendimiento km/L', value: '7.99', unit: 'km/L' },
            { name: 'Lavados realizados', value: '24', unit: '' },
            { name: 'Cambios de aceite', value: '8', unit: '' },
            { name: 'Reparaciones menores', value: '5', unit: '' },
            { name: 'Inspecciones diarias', value: '30/30', unit: '' },
            { name: 'GPS operativos', value: '100', unit: '%' },
            { name: 'Velocidad promedio', value: '62', unit: 'km/h' },
            { name: 'Excesos de velocidad', value: '3', unit: '' },
            { name: 'Estado neumáticos', value: '90', unit: '%' },
            { name: 'Satisfacción usuarios', value: '8.7/10', unit: '' }
          ]
        },
        {
          id: 't3',
          name: 'Autos Ejecutivos',
          metrics: [
            { name: 'Distancia recorrida', value: '5,200', unit: 'km' },
            { name: 'Servicios realizados', value: '95', unit: '' },
            { name: 'Tiempo promedio servicio', value: '25', unit: 'min' },
            { name: 'Puntualidad entregas', value: '96', unit: '%' },
            { name: 'Mantenimientos', value: '4', unit: '' },
            { name: 'Satisfacción usuarios', value: '9.2/10', unit: '' },
            { name: 'Consumo combustible', value: '520', unit: 'L' },
            { name: 'Rendimiento km/L', value: '10.0', unit: 'km/L' },
            { name: 'Limpieza interior', value: '98', unit: '%' },
            { name: 'Limpieza exterior', value: '95', unit: '%' },
            { name: 'Aire acondicionado OK', value: '100', unit: '%' },
            { name: 'Conductores uniformados', value: '100', unit: '%' },
            { name: 'Certificaciones vigentes', value: '5/5', unit: '' },
            { name: 'Quejas recibidas', value: '1', unit: '' },
            { name: 'Elogios recibidos', value: '8', unit: '' },
            { name: 'Cancelaciones', value: '2', unit: '' }
          ]
        },
        {
          id: 't4',
          name: 'Camiones de Carga',
          metrics: [
            { name: 'Toneladas transportadas', value: '3,450', unit: 'ton' },
            { name: 'Distancia total', value: '15,600', unit: 'km' },
            { name: 'Viajes completados', value: '145', unit: '' },
            { name: 'Tiempo promedio entrega', value: '2.5', unit: 'hrs' },
            { name: 'Cumplimiento entregas', value: '76', unit: '%' },
            { name: 'Entregas a tiempo', value: '110/145', unit: '' },
            { name: 'Retrasos promedio', value: '35', unit: 'min' },
            { name: 'Mantenimientos', value: '12', unit: '' },
            { name: 'Consumo combustible', value: '4,680', unit: 'L' },
            { name: 'Rendimiento km/L', value: '3.33', unit: 'km/L' },
            { name: 'Carga promedio', value: '23.8', unit: 'ton' },
            { name: 'Factor de carga', value: '79', unit: '%' },
            { name: 'Viajes vacíos', value: '12', unit: '%' },
            { name: 'Daños a carga', value: '3', unit: '' },
            { name: 'Reclamos clientes', value: '5', unit: '' },
            { name: 'Inspecciones aprobadas', value: '142/145', unit: '' },
            { name: 'Neumáticos cambiados', value: '18', unit: '' },
            { name: 'Fallas en ruta', value: '4', unit: '' },
            { name: 'Multas de tránsito', value: '2', unit: '' },
            { name: 'Conductores certificados', value: '8/8', unit: '' },
            { name: 'Horas de conducción', value: '1,450', unit: 'hrs' },
            { name: 'Descansos cumplidos', value: '98', unit: '%' }
          ]
        },
        {
          id: 't5',
          name: 'Gestión de Flota',
          metrics: [
            { name: 'Vehículos totales', value: '25', unit: '' },
            { name: 'Disponibilidad general', value: '84', unit: '%' },
            { name: 'Edad promedio flota', value: '4.2', unit: 'años' },
            { name: 'Kilometraje promedio', value: '125,000', unit: 'km' },
            { name: 'Costo operación mensual', value: '$285,000', unit: '' },
            { name: 'Costo por km', value: '$0.82', unit: '' },
            { name: 'Seguros al día', value: '25/25', unit: '' },
            { name: 'Permisos circulación', value: '25/25', unit: '' },
            { name: 'Revisiones técnicas', value: '23/25', unit: '' },
            { name: 'GPS instalados', value: '25/25', unit: '' },
            { name: 'Sistema de telemetría', value: '100', unit: '%' },
            { name: 'Control de velocidad', value: '95', unit: '%' }
          ]
        }
      ]
    }
  ]);

  // Sistema de usuarios
  const users = [
    {
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      name: 'Administrador Sistema',
      email: 'admin@contractorpro.cl'
    },
    {
      username: 'evaluador',
      password: 'eval123',
      role: 'evaluator',
      name: 'Juan Pérez',
      email: 'jperez@contractorpro.cl'
    }
  ];

  const dashboardStats = {
    totalContractors: 127,
    approved: 94.5,
    pending: 8,
    rejected: 23,
    avgScore: 82.3
  };

  const performanceData = [
    { month: 'Ene', score: 78 },
    { month: 'Feb', score: 81 },
    { month: 'Mar', score: 79 },
    { month: 'Abr', score: 83 },
    { month: 'May', score: 85 },
    { month: 'Jun', score: 82 }
  ];

  const categoryData = [
    { name: 'Explotación', value: 45 },
    { name: 'Construcción', value: 32 },
    { name: 'Mantenimiento', value: 28 },
    { name: 'Transporte', value: 22 }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  // Components
  const NavBar = () => (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-800">ContractorPro</span>
            </div>
            
            <nav className="flex gap-1">
              <NavButton
                icon={<Home className="w-4 h-4" />}
                text="Dashboard"
                active={currentView === 'dashboard'}
                onClick={() => setCurrentView('dashboard')}
              />
              <NavButton
                icon={<Search className="w-4 h-4" />}
                text="Búsqueda"
                active={currentView === 'search'}
                onClick={() => setCurrentView('search')}
              />
              <NavButton
                icon={<FileText className="w-4 h-4" />}
                text="Perfil"
                active={currentView === 'profile'}
                onClick={() => setCurrentView('profile')}
              />
              <NavButton
                icon={<CheckCircle className="w-4 h-4" />}
                text="Evaluación"
                active={currentView === 'evaluation'}
                onClick={() => setCurrentView('evaluation')}
              />
              {currentUser?.role === 'admin' && (
                <NavButton
                  icon={<Settings className="w-4 h-4" />}
                  text="Gestión Métricas"
                  active={currentView === 'metrics'}
                  onClick={() => setCurrentView('metrics')}
                />
              )}
              <NavButton
                icon={<TrendingUp className="w-4 h-4" />}
                text="Analytics"
                active={currentView === 'analytics'}
                onClick={() => setCurrentView('analytics')}
              />
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg">
              <User className="w-5 h-5 text-gray-600" />
              <div className="text-left">
                <div className="text-sm font-medium text-gray-700">{currentUser?.name}</div>
                <div className="text-xs text-gray-500">
                  {currentUser?.role === 'admin' ? '👑 Administrador' : '📋 Evaluador'}
                </div>
              </div>
            </button>
            <button
              onClick={() => {
                setCurrentUser(null);
                setCurrentView('login');
              }}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const NavButton = ({ icon, text, active, onClick }) => (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
        active
          ? 'bg-blue-50 text-blue-600'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span>{text}</span>
    </button>
  );

  const StatCard = ({ title, value, color, icon }) => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-gray-600 text-sm font-medium">{title}</div>
        <div className={`${color} p-2 rounded-lg text-white`}>
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-gray-800">{value}</div>
    </div>
  );

  const ActivityItem = ({ text, time, status }) => (
    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
      <div className={`w-2 h-2 rounded-full mt-2 ${
        status === 'success' ? 'bg-green-500' :
        status === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
      }`}></div>
      <div className="flex-1">
        <div className="text-sm text-gray-800">{text}</div>
        <div className="text-xs text-gray-500 mt-1">{time}</div>
      </div>
    </div>
  );

  const ContractorCard = ({ contractor, onSelect }) => (
    <div
      onClick={onSelect}
      className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="flex gap-4 flex-1">
          <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white text-xl font-bold ${
            contractor.status === 'approved' ? 'bg-green-500' :
            contractor.status === 'observation' ? 'bg-orange-500' : 'bg-red-500'
          }`}>
            {contractor.name.substring(0, 2)}
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800">{contractor.name}</h3>
            <p className="text-sm text-gray-600">RUT: {contractor.rut}</p>
            <div className="flex gap-2 mt-2">
              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                {contractor.category}
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                {contractor.workers} trabajadores
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-3xl font-bold text-blue-600">{contractor.score}</div>
          <div className="text-xs text-gray-500 mt-1">Score</div>
          <ChevronRight className="w-5 h-5 text-gray-400 mt-2 ml-auto" />
        </div>
      </div>
    </div>
  );

  const DocumentItem = ({ name, status }) => (
    <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
      <div className="flex items-center gap-2">
        <FileText className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-700">{name}</span>
      </div>
      <span className={`text-xs px-2 py-1 rounded ${
        status === 'Vigente' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
      }`}>
        {status}
      </span>
    </div>
  );

  const EvaluationItem = ({ date, score, type, status }) => (
    <div className="p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-800">{type}</span>
        <span className="text-lg font-bold text-blue-600">{score}</span>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>{date}</span>
        <span className={`px-2 py-1 rounded ${
          status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
        }`}>
          Aprobado
        </span>
      </div>
    </div>
  );

  const MetricCard = ({ title, value, change, trend }) => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="text-gray-600 text-sm mb-2">{title}</div>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-bold text-gray-800">{value}</div>
        <div className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </div>
      </div>
    </div>
  );

  const AlertItem = ({ text, severity }) => (
    <div className={`p-3 rounded-lg flex items-start gap-3 ${
      severity === 'warning' ? 'bg-orange-50' : 'bg-blue-50'
    }`}>
      <AlertCircle className={`w-5 h-5 mt-0.5 ${
        severity === 'warning' ? 'text-orange-600' : 'text-blue-600'
      }`} />
      <span className="text-sm text-gray-800">{text}</span>
    </div>
  );

  // Login Screen
  const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
      const user = users.find(u => u.username === username && u.password === password);
      
      if (user) {
        setCurrentUser(user);
        setCurrentView('dashboard');
        setError('');
      } else {
        setError('Usuario o contraseña incorrectos');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="inline-block p-3 bg-blue-100 rounded-full mb-4">
              <Building2 className="w-12 h-12 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">ContractorPro</h1>
            <p className="text-gray-600 mt-2">Sistema de Gestión de Contratistas</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Usuario
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingrese su usuario"
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              INICIAR SESIÓN
            </button>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-4">
              <strong>Usuarios de prueba:</strong>
            </p>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="bg-blue-50 p-3 rounded-lg">
                <strong className="text-blue-700">👤 Administrador:</strong>
                <br/>Usuario: <code className="bg-white px-2 py-1 rounded">admin</code> / 
                Contraseña: <code className="bg-white px-2 py-1 rounded">admin123</code>
                <br/><span className="text-xs text-blue-600">• Puede agregar, modificar y eliminar métricas</span>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <strong className="text-green-700">👤 Evaluador:</strong>
                <br/>Usuario: <code className="bg-white px-2 py-1 rounded">evaluador</code> / 
                Contraseña: <code className="bg-white px-2 py-1 rounded">eval123</code>
                <br/><span className="text-xs text-green-600">• Solo puede visualizar y evaluar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main Dashboard
  const Dashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard Principal</h1>
          <p className="text-gray-600 mt-1">Resumen general del sistema de contratistas</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <StatCard
            title="Total Contratistas"
            value={dashboardStats.totalContractors}
            color="bg-blue-500"
            icon={<Building2 className="w-6 h-6" />}
          />
          <StatCard
            title="Tasa Aprobación"
            value={`${dashboardStats.approved}%`}
            color="bg-green-500"
            icon={<CheckCircle className="w-6 h-6" />}
          />
          <StatCard
            title="En Revisión"
            value={dashboardStats.pending}
            color="bg-orange-500"
            icon={<Clock className="w-6 h-6" />}
          />
          <StatCard
            title="Rechazados"
            value={dashboardStats.rejected}
            color="bg-red-500"
            icon={<AlertCircle className="w-6 h-6" />}
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Evolución de Desempeño
            </h3>
            <LineChart width={500} height={300} data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Distribución por Categoría
            </h3>
            <PieChart width={500} height={300}>
              <Pie
                data={categoryData}
                cx={250}
                cy={150}
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Actividad Reciente
          </h3>
          <div className="space-y-3">
            <ActivityItem
              text="Minera Norte S.A. - Evaluación completada con score 94.5"
              time="Hace 2 horas"
              status="success"
            />
            <ActivityItem
              text="Nuevos documentos subidos por Constructora Los Andes"
              time="Hace 5 horas"
              status="info"
            />
            <ActivityItem
              text="Alerta: Certificación próxima a vencer - Servicios Industriales"
              time="Hace 1 día"
              status="warning"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Intelligent Search
  const IntelligentSearch = () => {
    const filteredContractors = contractorsData.filter(c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.rut.includes(searchQuery) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        
        <div className="max-w-7xl mx-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Búsqueda Inteligente</h1>
            <p className="text-gray-600 mt-1">Encuentra y evalúa contratistas rápidamente</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por nombre, RUT, categoría o servicio..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Buscar
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium">
                Filtros
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {filteredContractors.map(contractor => (
              <ContractorCard
                key={contractor.id}
                contractor={contractor}
                onSelect={() => {
                  setSelectedContractor(contractor);
                  setCurrentView('profile');
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Contractor Profile
  const ContractorProfile = () => {
    if (!selectedContractor) {
      return (
        <div className="min-h-screen bg-gray-50">
          <NavBar />
          <div className="max-w-7xl mx-auto p-6">
            <div className="text-center py-12">
              <p className="text-gray-600">Seleccione un contratista desde la búsqueda</p>
              <button
                onClick={() => setCurrentView('search')}
                className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Ir a Búsqueda
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        
        <div className="max-w-7xl mx-auto p-6">
          <button
            onClick={() => setCurrentView('search')}
            className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            ← Volver a búsqueda
          </button>
          
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-3xl font-bold">
                  {selectedContractor.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{selectedContractor.name}</h1>
                  <p className="text-gray-600 mt-1">RUT: {selectedContractor.rut}</p>
                  <div className="flex gap-2 mt-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedContractor.status === 'approved' ? 'bg-green-100 text-green-700' :
                      selectedContractor.status === 'observation' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {selectedContractor.status === 'approved' ? 'Aprobado' :
                       selectedContractor.status === 'observation' ? 'En Observación' : 'Rechazado'}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {selectedContractor.category}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-4xl font-bold text-blue-600">{selectedContractor.score}</div>
                <div className="text-gray-600 text-sm">Score Global</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-gray-600 text-sm mb-2">Trabajadores</div>
              <div className="text-3xl font-bold text-gray-800">{selectedContractor.workers}</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-gray-600 text-sm mb-2">Contratos Activos</div>
              <div className="text-3xl font-bold text-gray-800">{selectedContractor.contracts}</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-gray-600 text-sm mb-2">Cumplimiento</div>
              <div className="text-3xl font-bold text-green-600">{selectedContractor.compliance}%</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-gray-600 text-sm mb-2">Nivel de Riesgo</div>
              <div className={`text-2xl font-bold ${
                selectedContractor.riskLevel === 'low' ? 'text-green-600' :
                selectedContractor.riskLevel === 'medium' ? 'text-orange-600' :
                'text-red-600'
              }`}>
                {selectedContractor.riskLevel === 'low' ? 'Bajo' :
                 selectedContractor.riskLevel === 'medium' ? 'Medio' : 'Alto'}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Certificaciones y Cumplimiento
              </h3>
              <div className="space-y-3">
                {selectedContractor.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-800">{cert}</span>
                  </div>
                ))}
                {selectedContractor.certifications.length === 0 && (
                  <div className="text-gray-500 text-sm">No hay certificaciones registradas</div>
                )}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">Documentación</h4>
                <div className="space-y-2">
                  <DocumentItem name="Informe Financiero 2024" status="Vigente" />
                  <DocumentItem name="Póliza de Seguros" status="Vigente" />
                  <DocumentItem name="Registro Laboral" status="Por vencer" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Historial de Evaluaciones
              </h3>
              <div className="space-y-4">
                <EvaluationItem
                  date="15 Sep 2025"
                  score={94.5}
                  type="Evaluación Integral"
                  status="approved"
                />
                <EvaluationItem
                  date="20 Jun 2025"
                  score={91.2}
                  type="Auditoría de Seguridad"
                  status="approved"
                />
                <EvaluationItem
                  date="10 Mar 2025"
                  score={88.7}
                  type="Evaluación Financiera"
                  status="approved"
                />
              </div>
              
              <button className="w-full mt-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Nueva Evaluación
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Evaluation System
  const EvaluationSystem = () => {
    const [selectedContractorForEval, setSelectedContractorForEval] = useState(null);
    const [taskRatings, setTaskRatings] = useState({});
    const [overallComments, setOverallComments] = useState('');

    const handleTaskRating = (taskId, rating) => {
      setTaskRatings(prev => ({
        ...prev,
        [taskId]: rating
      }));
    };

    const calculateAverageScore = () => {
      const ratings = Object.values(taskRatings);
      if (ratings.length === 0) return 0;
      const sum = ratings.reduce((acc, val) => acc + val, 0);
      return (sum / ratings.length).toFixed(1);
    };

    const handleSubmitEvaluation = () => {
      const avgScore = calculateAverageScore();
      alert(`Evaluación enviada exitosamente!\n\nContratista: ${selectedContractorForEval.name}\nScore Promedio: ${avgScore}\nTareas Evaluadas: ${Object.keys(taskRatings).length}`);
      
      setTaskRatings({});
      setOverallComments('');
      setSelectedContractorForEval(null);
    };

    const RatingStars = ({ taskId, currentRating }) => (
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            onClick={() => handleTaskRating(taskId, star * 20)}
            className={`text-2xl transition-colors ${
              currentRating >= star * 20 ? 'text-yellow-400' : 'text-gray-300'
            } hover:text-yellow-400`}
          >
            ★
          </button>
        ))}
        <span className="ml-2 text-sm text-gray-600 self-center">
          {currentRating ? `${currentRating}/100` : 'Sin calificar'}
        </span>
      </div>
    );

    if (!selectedContractorForEval) {
      return (
        <div className="min-h-screen bg-gray-50">
          <NavBar />
          
          <div className="max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Sistema de Evaluación</h1>
              <p className="text-gray-600 mt-1">Seleccione un contratista para evaluar su desempeño</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contractorsData.map(contractor => (
                <div
                  key={contractor.id}
                  onClick={() => setSelectedContractorForEval(contractor)}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-blue-500"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                      <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white text-xl font-bold ${
                        contractor.status === 'approved' ? 'bg-green-500' :
                        contractor.status === 'observation' ? 'bg-orange-500' : 'bg-red-500'
                      }`}>
                        {contractor.name.substring(0, 2)}
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{contractor.name}</h3>
                        <p className="text-sm text-gray-600">{contractor.category}</p>
                        <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {contractor.tasks.length} tareas disponibles
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{contractor.score}</div>
                      <div className="text-xs text-gray-500">Score actual</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-600">
                      Última evaluación: {contractor.lastEval}
                    </div>
                    <button className="text-blue-600 font-medium hover:text-blue-800 flex items-center gap-1">
                      Evaluar ahora
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        
        <div className="max-w-7xl mx-auto p-6">
          <button
            onClick={() => setSelectedContractorForEval(null)}
            className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            ← Volver a selección de contratistas
          </button>
          
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Evaluación de Desempeño</h1>
                <p className="text-blue-100">{selectedContractorForEval.name}</p>
                <p className="text-blue-200 text-sm mt-1">{selectedContractorForEval.category} • RUT: {selectedContractorForEval.rut}</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{calculateAverageScore()}</div>
                <div className="text-blue-200 text-sm">Score Evaluación</div>
              </div>
            </div>
          </div>
          
          <div className="mb-6 bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Progreso de Evaluación</h2>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{
                      width: `${(Object.keys(taskRatings).length / selectedContractorForEval.tasks.length) * 100}%`
                    }}
                  ></div>
                </div>
              </div>
              <div className="text-sm font-medium text-gray-700">
                {Object.keys(taskRatings).length} de {selectedContractorForEval.tasks.length} tareas evaluadas
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            {selectedContractorForEval.tasks.map((task, idx) => (
              <div key={task.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          Tarea {idx + 1}
                        </span>
                        <h3 className="text-xl font-bold text-gray-800">{task.name}</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <div className="text-xs text-gray-600 font-medium">Total Métricas</div>
                          <div className="text-2xl font-bold text-blue-600">{task.metrics.length}</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <div className="text-xs text-gray-600 font-medium">Calificación</div>
                          <div className="text-2xl font-bold text-yellow-600">
                            {taskRatings[task.id] ? `${taskRatings[task.id]}/100` : '--'}
                          </div>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <div className="text-xs text-gray-600 font-medium">Estado</div>
                          <div className={`text-sm font-bold ${taskRatings[task.id] ? 'text-green-600' : 'text-gray-400'}`}>
                            {taskRatings[task.id] ? '✓ Evaluada' : 'Pendiente'}
                          </div>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <div className="text-xs text-gray-600 font-medium">Categoría</div>
                          <div className="text-sm font-bold text-gray-700">
                            {selectedContractorForEval.category}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-3">Calificación General:</p>
                        <RatingStars taskId={task.id} currentRating={taskRatings[task.id] || 0} />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                      {task.metrics.length} indicadores
                    </span>
                    Métricas de Desempeño Detalladas
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
                    {task.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-3 border border-gray-200 hover:shadow-md transition-all hover:border-blue-300">
                        <div className="text-xs text-gray-600 mb-1 font-medium line-clamp-2">{metric.name}</div>
                        <div className="text-xl font-bold text-gray-800">
                          {metric.value}
                          {metric.unit && <span className="text-xs text-gray-600 ml-1 font-normal">{metric.unit}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Comentarios Generales</h3>
            <textarea
              value={overallComments}
              onChange={(e) => setOverallComments(e.target.value)}
              placeholder="Ingrese comentarios adicionales sobre el desempeño del contratista..."
              className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
          
          <div className="mt-6 flex gap-4">
            <button
              onClick={handleSubmitEvaluation}
              disabled={Object.keys(taskRatings).length === 0}
              className={`flex-1 py-4 rounded-lg font-semibold text-lg transition-all ${
                Object.keys(taskRatings).length === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
              }`}
            >
              Enviar Evaluación
            </button>
            <button
              onClick={() => {
                setTaskRatings({});
                setOverallComments('');
              }}
              className="px-8 py-4 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Metrics Management (Solo Admin)
  const MetricsManagement = () => {
    const [selectedContractorForMetrics, setSelectedContractorForMetrics] = useState(null);
    const [selectedTask, setSelectedTask] = useState(null);
    const [editingMetric, setEditingMetric] = useState(null);
    const [newMetric, setNewMetric] = useState({ name: '', value: '', unit: '' });
    const [newTask, setNewTask] = useState({ name: '', metrics: [] });
    const [showAddMetric, setShowAddMetric] = useState(false);
    const [showAddTask, setShowAddTask] = useState(false);

    if (currentUser?.role !== 'admin') {
      return (
        <div className="min-h-screen bg-gray-50">
          <NavBar />
          <div className="max-w-7xl mx-auto p-6">
            <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-800 mb-2">Acceso Denegado</h2>
              <p className="text-red-600">Solo los administradores pueden acceder a esta sección.</p>
            </div>
          </div>
        </div>
      );
    }

    const handleAddMetric = (taskId) => {
      if (newMetric.name && newMetric.value) {
        setContractorsData(prev => prev.map(contractor => {
          if (contractor.id === selectedContractorForMetrics.id) {
            return {
              ...contractor,
              tasks: contractor.tasks.map(task => {
                if (task.id === taskId) {
                  return {
                    ...task,
                    metrics: [...task.metrics, { ...newMetric }]
                  };
                }
                return task;
              })
            };
          }
          return contractor;
        }));
        setNewMetric({ name: '', value: '', unit: '' });
        setShowAddMetric(false);
        alert('Métrica agregada exitosamente');
      }
    };

    const handleDeleteMetric = (taskId, metricIndex) => {
      if (confirm('¿Está seguro de eliminar esta métrica?')) {
        setContractorsData(prev => prev.map(contractor => {
          if (contractor.id === selectedContractorForMetrics.id) {
            return {
              ...contractor,
              tasks: contractor.tasks.map(task => {
                if (task.id === taskId) {
                  return {
                    ...task,
                    metrics: task.metrics.filter((_, idx) => idx !== metricIndex)
                  };
                }
                return task;
              })
            };
          }
          return contractor;
        }));
        alert('Métrica eliminada exitosamente');
      }
    };

    const handleUpdateMetric = (taskId, metricIndex, updatedMetric) => {
      setContractorsData(prev => prev.map(contractor => {
        if (contractor.id === selectedContractorForMetrics.id) {
          return {
            ...contractor,
            tasks: contractor.tasks.map(task => {
              if (task.id === taskId) {
                return {
                  ...task,
                  metrics: task.metrics.map((metric, idx) => 
                    idx === metricIndex ? updatedMetric : metric
                  )
                };
              }
              return task;
            })
          };
        }
        return contractor;
      }));
      setEditingMetric(null);
      alert('Métrica actualizada exitosamente');
    };

    const handleAddTask = () => {
      if (newTask.name) {
        const taskId = `t${Date.now()}`;
        setContractorsData(prev => prev.map(contractor => {
          if (contractor.id === selectedContractorForMetrics.id) {
            return {
              ...contractor,
              tasks: [...contractor.tasks, { id: taskId, ...newTask, metrics: [] }]
            };
          }
          return contractor;
        }));
        setNewTask({ name: '', metrics: [] });
        setShowAddTask(false);
        alert('Tarea agregada exitosamente');
      }
    };

    const handleDeleteTask = (taskId) => {
      if (confirm('¿Está seguro de eliminar esta tarea y todas sus métricas?')) {
        setContractorsData(prev => prev.map(contractor => {
          if (contractor.id === selectedContractorForMetrics.id) {
            return {
              ...contractor,
              tasks: contractor.tasks.filter(task => task.id !== taskId)
            };
          }
          return contractor;
        }));
        alert('Tarea eliminada exitosamente');
      }
    };

    if (!selectedContractorForMetrics) {
      return (
        <div className="min-h-screen bg-gray-50">
          <NavBar />
          
          <div className="max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Gestión de Métricas</h1>
              <p className="text-gray-600 mt-1">Administre las tareas y métricas de cada contratista</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-3">
                <Settings className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Panel de Administración</h3>
                  <p className="text-sm text-blue-700">Seleccione un contratista para agregar, modificar o eliminar sus tareas y métricas de evaluación.</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contractorsData.map(contractor => (
                <div
                  key={contractor.id}
                  onClick={() => setSelectedContractorForMetrics(contractor)}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-blue-500"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                      <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white text-xl font-bold ${
                        contractor.status === 'approved' ? 'bg-green-500' :
                        contractor.status === 'observation' ? 'bg-orange-500' : 'bg-red-500'
                      }`}>
                        {contractor.name.substring(0, 2)}
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{contractor.name}</h3>
                        <p className="text-sm text-gray-600">{contractor.category}</p>
                        <div className="mt-2 flex gap-2">
                          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            {contractor.tasks.length} tareas
                          </span>
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            {contractor.tasks.reduce((sum, t) => sum + t.metrics.length, 0)} métricas
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        
        <div className="max-w-7xl mx-auto p-6">
          <button
            onClick={() => setSelectedContractorForMetrics(null)}
            className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            ← Volver a selección
          </button>
          
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl shadow-lg p-8 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Gestión de Métricas</h1>
                <p className="text-purple-100">{selectedContractorForMetrics.name}</p>
                <p className="text-purple-200 text-sm mt-1">{selectedContractorForMetrics.category}</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{selectedContractorForMetrics.tasks.length}</div>
                <div className="text-purple-200 text-sm">Tareas</div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <button
              onClick={() => setShowAddTask(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center gap-2"
            >
              <span className="text-xl">+</span> Agregar Nueva Tarea
            </button>
          </div>

          {showAddTask && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border-2 border-green-500">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Nueva Tarea</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de la Tarea</label>
                  <input
                    type="text"
                    value={newTask.name}
                    onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                    placeholder="Ej: Transporte de Personal"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleAddTask}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                  >
                    Guardar Tarea
                  </button>
                  <button
                    onClick={() => {
                      setShowAddTask(false);
                      setNewTask({ name: '', metrics: [] });
                    }}
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
          
          <div className="space-y-6">
            {selectedContractorForMetrics.tasks.map((task, idx) => (
              <div key={task.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        Tarea {idx + 1}
                      </span>
                      <h3 className="text-xl font-bold text-gray-800">{task.name}</h3>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                        {task.metrics.length} métricas
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedTask(task.id);
                          setShowAddMetric(true);
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
                      >
                        + Agregar Métrica
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium"
                      >
                        Eliminar Tarea
                      </button>
                    </div>
                  </div>

                  {showAddMetric && selectedTask === task.id && (
                    <div className="bg-white rounded-lg p-4 mb-4 border-2 border-blue-500">
                      <h4 className="font-semibold text-gray-800 mb-3">Nueva Métrica</h4>
                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Nombre</label>
                          <input
                            type="text"
                            value={newMetric.name}
                            onChange={(e) => setNewMetric({ ...newMetric, name: e.target.value })}
                            placeholder="Ej: Distancia recorrida"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Valor</label>
                          <input
                            type="text"
                            value={newMetric.value}
                            onChange={(e) => setNewMetric({ ...newMetric, value: e.target.value })}
                            placeholder="Ej: 8,450"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Unidad</label>
                          <input
                            type="text"
                            value={newMetric.unit}
                            onChange={(e) => setNewMetric({ ...newMetric, unit: e.target.value })}
                            placeholder="Ej: km"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddMetric(task.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                        >
                          Guardar
                        </button>
                        <button
                          onClick={() => {
                            setShowAddMetric(false);
                            setSelectedTask(null);
                            setNewMetric({ name: '', value: '', unit: '' });
                          }}
                          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {task.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="bg-gray-50 rounded-lg p-4 border border-gray-200 relative group">
                        {editingMetric === `${task.id}-${mIdx}` ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              defaultValue={metric.name}
                              onBlur={(e) => handleUpdateMetric(task.id, mIdx, { ...metric, name: e.target.value })}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                            />
                            <div className="flex gap-2">
                              <input
                                type="text"
                                defaultValue={metric.value}
                                onBlur={(e) => handleUpdateMetric(task.id, mIdx, { ...metric, value: e.target.value })}
                                className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                              />
                              <input
                                type="text"
                                defaultValue={metric.unit}
                                onBlur={(e) => handleUpdateMetric(task.id, mIdx, { ...metric, unit: e.target.value })}
                                className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                              />
                            </div>
                            <button
                              onClick={() => setEditingMetric(null)}
                              className="text-xs text-blue-600 hover:text-blue-800"
                            >
                              Finalizar edición
                            </button>
                          </div>
                        ) : (
                          <>
                            <div className="text-xs text-gray-600 mb-1 font-medium">{metric.name}</div>
                            <div className="text-xl font-bold text-gray-800">
                              {metric.value}
                              {metric.unit && <span className="text-xs text-gray-600 ml-1 font-normal">{metric.unit}</span>}
                            </div>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                              <button
                                onClick={() => setEditingMetric(`${task.id}-${mIdx}`)}
                                className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-xs"
                              >
                                ✎
                              </button>
                              <button
                                onClick={() => handleDeleteMetric(task.id, mIdx)}
                                className="p-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs"
                              >
                                ×
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {task.metrics.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No hay métricas. Agregue la primera métrica usando el botón superior.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Analytics Dashboard
  const Analytics = () => (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Análisis avanzado y métricas del sistema</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <MetricCard
            title="Score Promedio"
            value="82.3"
            change="+5.2%"
            trend="up"
          />
          <MetricCard
            title="Tiempo Promedio Evaluación"
            value="3.2 días"
            change="-18%"
            trend="up"
          />
          <MetricCard
            title="Tasa de Renovación"
            value="89%"
            change="+12%"
            trend="up"
          />
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Tendencias de Performance
          </h3>
          <LineChart width={1100} height={400} data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Top Contratistas del Mes
            </h3>
            <div className="space-y-3">
              {contractorsData.slice(0, 3).map((c, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800">{c.name}</div>
                    <div className="text-sm text-gray-600">{c.category}</div>
                  </div>
                  <div className="text-xl font-bold text-blue-600">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Alertas y Notificaciones
            </h3>
            <div className="space-y-3">
              <AlertItem
                text="5 certificaciones próximas a vencer"
                severity="warning"
              />
              <AlertItem
                text="Nuevas regulaciones disponibles"
                severity="info"
              />
              <AlertItem
                text="3 evaluaciones pendientes de revisión"
                severity="warning"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Main render
  return (
    <div>
      {currentView === 'login' && <LoginScreen />}
      {currentView === 'dashboard' && <Dashboard />}
      {currentView === 'search' && <IntelligentSearch />}
      {currentView === 'profile' && <ContractorProfile />}
      {currentView === 'evaluation' && <EvaluationSystem />}
      {currentView === 'metrics' && <MetricsManagement />}
      {currentView === 'analytics' && <Analytics />}
    </div>
  );
};

export default ContractorManagementSystem;