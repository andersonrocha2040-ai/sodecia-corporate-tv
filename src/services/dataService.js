import axios from 'axios';
import { API_CONFIG } from '../config/constants';

/**
 * Fetch company data from JSON file or API
 * @returns {Promise<Object>} Company data (KPIs, metrics, news)
 */
export const fetchCompanyData = async () => {
  try {
    const response = await axios.get(API_CONFIG.COMPANY_DATA_URL);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Error fetching company data:', error);
    return {
      success: false,
      error: error.message,
      data: getMockCompanyData(),
    };
  }
};

/**
 * Mock company data for development and fallback
 * @returns {Object} Mock data structure
 */
export const getMockCompanyData = () => {
  return {
    company: {
      name: 'SODECIA',
      fullName: 'Sodecia GA',
      location: 'Guarda, Portugal',
      tagline: 'Excelência em Serviços',
    },
    kpis: [
      {
        id: 'revenue',
        title: 'Receita',
        value: '€2.4M',
        target: '€2.5M',
        percentage: 96,
        trend: 'up',
        unit: '€ (em milhares)',
        icon: '📊',
      },
      {
        id: 'clients',
        title: 'Clientes Ativos',
        value: '247',
        target: '250',
        percentage: 98.8,
        trend: 'up',
        unit: 'clientes',
        icon: '👥',
      },
      {
        id: 'satisfaction',
        title: 'Satisfação',
        value: '9.2/10',
        target: '9.5/10',
        percentage: 97.4,
        trend: 'stable',
        unit: 'pontuação',
        icon: '😊',
      },
      {
        id: 'projects',
        title: 'Projetos Ativos',
        value: '18',
        target: '20',
        percentage: 90,
        trend: 'up',
        unit: 'projetos',
        icon: '🎯',
      },
    ],
    metrics: [
      {
        id: 'productivity',
        title: 'Produtividade',
        value: 94,
        unit: '%',
        status: 'success',
        lastUpdate: new Date(),
      },
      {
        id: 'efficiency',
        title: 'Eficiência',
        value: 87,
        unit: '%',
        status: 'success',
        lastUpdate: new Date(),
      },
      {
        id: 'quality',
        title: 'Qualidade',
        value: 92,
        unit: '%',
        status: 'success',
        lastUpdate: new Date(),
      },
      {
        id: 'teamMorale',
        title: 'Moral da Equipa',
        value: 88,
        unit: '%',
        status: 'warning',
        lastUpdate: new Date(),
      },
    ],
    news: [
      {
        id: 1,
        title: 'Novo Cliente Corporativo Assinado',
        description: 'Sodecia assinou contrato com empresa multinacional por €500k',
        date: new Date(Date.now() - 2 * 60 * 60 * 1000),
        category: 'business',
        icon: '🎉',
        priority: 'high',
      },
      {
        id: 2,
        title: 'Equipa Alcança Meta de Produtividade',
        description: 'Departamento de TI ultrapassou meta mensal em 15%',
        date: new Date(Date.now() - 4 * 60 * 60 * 1000),
        category: 'achievement',
        icon: '🏆',
        priority: 'high',
      },
      {
        id: 3,
        title: 'Reunião de Estratégia',
        description: 'Próxima reunião com direção será terça-feira às 14h',
        date: new Date(Date.now() - 8 * 60 * 60 * 1000),
        category: 'event',
        icon: '📅',
        priority: 'medium',
      },
      {
        id: 4,
        title: 'Manutenção de Servidores',
        description: 'Manutenção programada para este fim de semana',
        date: new Date(Date.now() - 12 * 60 * 60 * 1000),
        category: 'maintenance',
        icon: '⚙️',
        priority: 'medium',
      },
    ],
    employees: [
      { id: 1, name: 'João Silva', department: 'Gestão', role: 'CEO' },
      { id: 2, name: 'Maria Santos', department: 'Financeiro', role: 'CFO' },
      { id: 3, name: 'Pedro Oliveira', department: 'TI', role: 'Diretor TI' },
      { id: 4, name: 'Ana Costa', department: 'RH', role: 'Diretora RH' },
      { id: 5, name: 'Carlos Mendes', department: 'Vendas', role: 'Gerente' },
    ],
  };
};