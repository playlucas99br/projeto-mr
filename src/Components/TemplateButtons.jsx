import { useState, useEffect } from 'react';
import Button from './button';
import './TemplateTabs.css';

function TemplateButtons({ applyTemplate, onGroupsChange }) {
  const [groupPage, setGroupPage] = useState(0);

  const templateGroups = {
    basic: [
      { key: 'comentarios', label: 'Comentários' },
      { key: 'widgetTarefas', label: 'Widget - Tarefas' },
      { key: 'widgetAniversariantes', label: 'Widget - Aniversariantes' },
      { key: 'centralTarefas', label: 'Central de tarefas' },
      { key: 'cadastroAusencia', label: 'Cadastro de ausência' }
    ],
    testing: [
      { key: 'unitTesting', label: 'Unit Testing' },
      { key: 'integrationTesting', label: 'Integration Testing' },
      { key: 'e2eTesting', label: 'E2E Testing' },
      { key: 'apiTesting', label: 'API Testing' },
      { key: 'mobileTesting', label: 'Mobile Testing' },
      { key: 'crossBrowserTesting', label: 'Cross Browser Testing' },
      { key: 'smokeTesting', label: 'Smoke Testing' },
      { key: 'unitTesting', label: 'Unit Testing' },
      { key: 'integrationTesting', label: 'Integration Testing' },
      { key: 'e2eTesting', label: 'E2E Testing' },
      { key: 'apiTesting', label: 'API Testing' },
      { key: 'mobileTesting', label: 'Mobile Testing' },
      { key: 'crossBrowserTesting', label: 'Cross Browser Testing' },
      { key: 'smokeTesting', label: 'Smoke Testing' },
      { key: 'unitTesting', label: 'Unit Testing' },
      { key: 'integrationTesting', label: 'Integration Testing' },
      { key: 'e2eTesting', label: 'E2E Testing' },
      { key: 'apiTesting', label: 'API Testing' },
      { key: 'mobileTesting', label: 'Mobile Testing' },
      { key: 'crossBrowserTesting', label: 'Cross Browser Testing' },
      { key: 'smokeTesting', label: 'Smoke Testing' },
      { key: 'unitTesting', label: 'Unit Testing' },
      { key: 'integrationTesting', label: 'Integration Testing' },
      { key: 'e2eTesting', label: 'E2E Testing' },
      { key: 'apiTesting', label: 'API Testing' },
      { key: 'mobileTesting', label: 'Mobile Testing' },
      { key: 'crossBrowserTesting', label: 'Cross Browser Testing' },
      { key: 'smokeTesting', label: 'Smoke Testing' },
      { key: 'unitTesting', label: 'Unit Testing' },
      { key: 'integrationTesting', label: 'Integration Testing' },
      { key: 'e2eTesting', label: 'E2E Testing' },
      { key: 'apiTesting', label: 'API Testing' },
      { key: 'mobileTesting', label: 'Mobile Testing' },
      { key: 'crossBrowserTesting', label: 'Cross Browser Testing' },
      { key: 'smokeTesting', label: 'Smoke Testing' },
      { key: 'unitTesting', label: 'Unit Testing' },
      { key: 'integrationTesting', label: 'Integration Testing' },
      { key: 'e2eTesting', label: 'E2E Testing' },
      { key: 'apiTesting', label: 'API Testing' },
      { key: 'mobileTesting', label: 'Mobile Testing' },
      { key: 'crossBrowserTesting', label: 'Cross Browser Testing' },
      { key: 'smokeTesting', label: 'Smoke Testing' },
      { key: 'regressionTesting', label: 'Regression Testing' }
    ],
    auditoria: [
      { key: 'auditoriaSeguranca', label: 'Auditoria de Segurança' },
      { key: 'auditoriaCodigo', label: 'Auditoria de Código' },
      { key: 'auditoriaCompliance', label: 'Auditoria de Compliance' },
      { key: 'auditoriaProcessos', label: 'Auditoria de Processos' },
      { key: 'auditoriaDados', label: 'Auditoria de Dados' }
    ],
    risco: [
      { key: 'riscoSeguranca', label: 'Análise de Risco - Segurança' },
      { key: 'riscoPerformance', label: 'Análise de Risco - Performance' },
      { key: 'riscoNegocio', label: 'Análise de Risco - Negócio' },
      { key: 'riscoTecnico', label: 'Análise de Risco - Técnico' },
      { key: 'riscoOperacional', label: 'Análise de Risco - Operacional' }
    ],
    desempenho: [
      { key: 'loadTesting', label: 'Load Testing' },
      { key: 'stressTesting', label: 'Stress Testing' },
      { key: 'performanceTesting', label: 'Performance Testing' },
      { key: 'capacityTesting', label: 'Capacity Testing' },
      { key: 'benchmarkTesting', label: 'Benchmark Testing' }
    ],
    labs: [
      { key: 'labExperimento', label: 'Lab - Experimento' },
      { key: 'labPoc', label: 'Lab - Proof of Concept' },
      { key: 'labPrototipo', label: 'Lab - Protótipo' },
      { key: 'labTeste', label: 'Lab - Teste Exploratório' },
      { key: 'labValidacao', label: 'Lab - Validação' }
    ],
    manutencao: [
      { key: 'manutencaoPreventiva', label: 'Manutenção Preventiva' },
      { key: 'manutencaoCorretiva', label: 'Manutenção Corretiva' },
      { key: 'manutencaoEvolutiva', label: 'Manutenção Evolutiva' },
      { key: 'manutencaoAdaptativa', label: 'Manutenção Adaptativa' },
      { key: 'manutencaoRefactoring', label: 'Manutenção - Refactoring' }
    ],
    qualidade: [
      { key: 'securityTesting', label: 'Security Testing' },
      { key: 'usabilityTesting', label: 'Usability Testing' },
      { key: 'accessibilityTesting', label: 'Accessibility Testing' },
      { key: 'databaseTesting', label: 'Database Testing' }
    ]
  };

  const groupKeys = Object.keys(templateGroups);
  const groupsPerPage = 4;
  const totalGroupPages = Math.ceil(groupKeys.length / groupsPerPage);
  const currentGroupKeys = groupKeys.slice(groupPage * groupsPerPage, (groupPage + 1) * groupsPerPage);
  
  useEffect(() => {
    const currentGroupTitles = currentGroupKeys.map(key => groupTitles[key]);
    onGroupsChange?.(currentGroupTitles);
  }, [groupPage, currentGroupKeys, onGroupsChange]);
  
  const groupTitles = {
    basic: 'Básico',
    testing: 'Testing', 
    auditoria: 'Auditoria',
    risco: 'Risco',
    desempenho: 'Desempenho',
    labs: 'Labs',
    manutencao: 'Manutenção',
    qualidade: 'Qualidade'
  };

  return (
    <div className="templates-section">
      <div id="mr-templates" className="template-group">
        <h3 className="template-title">Templates: MR</h3>
        <div className="template-buttons">
          <Button onClick={() => applyTemplate('mrFront')} variant="outline">MR - Front</Button>
          <Button onClick={() => applyTemplate('mrBack')} variant="outline">MR - Back</Button>
          <Button onClick={() => applyTemplate('mrHotfix')} variant="outline">MR - Hotfix</Button>
          <Button onClick={() => applyTemplate('mrRefactor')} variant="outline">MR - Refactor</Button>
        </div>
      </div>

      <div id="test-templates" className="template-section">
        {totalGroupPages > 1 && (
          <div className="group-pagination">
            <button 
              onClick={() => setGroupPage(p => Math.max(0, p - 1))}
              disabled={groupPage === 0}
              className="pagination-btn"
            >
              ← Anterior
            </button>
            <span className="pagination-info">
              {groupPage + 1} de {totalGroupPages}
            </span>
            <button 
              onClick={() => setGroupPage(p => Math.min(totalGroupPages - 1, p + 1))}
              disabled={groupPage === totalGroupPages - 1}
              className="pagination-btn"
            >
              Próximo →
            </button>
          </div>
        )}
        
        {currentGroupKeys.map(groupKey => (
          <div key={groupKey} className="template-group">
            <h3 className="template-title">{groupTitles[groupKey]}</h3>
            <div className="template-buttons">
              {templateGroups[groupKey].map(template => (
                <Button 
                  key={template.key}
                  onClick={() => applyTemplate(template.key)} 
                  variant="outline"
                >
                  {template.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplateButtons;