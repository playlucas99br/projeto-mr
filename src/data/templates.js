export const templates = {
  mrFront: `# MR - Front

## 📋 Contexto
Descreva o contexto e motivação para esta mudança.

## 🎯 Objetivo
- [ ] Implementar nova funcionalidade
- [ ] Corrigir bug
- [ ] Melhorar performance

## 🖼️ Screenshots
<!-- Adicione screenshots antes/depois -->

## 🧪 Testes realizados
- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Testes manuais

## 📱 Responsividade
- [ ] Desktop
- [ ] Tablet
- [ ] Mobile

## ✅ Checklist
- [ ] Código revisado
- [ ] Sem console.log
- [ ] Componentes documentados`,

  mrBack: `# MR - Back

## 📋 Contexto
Descreva o contexto e motivação para esta mudança.

## 🎯 Objetivo
- [ ] Nova API/endpoint
- [ ] Correção de bug
- [ ] Otimização de performance

## 🔧 Alterações técnicas
### Banco de dados
- [ ] Migrations
- [ ] Seeds
- [ ] Índices

### APIs
- [ ] Novos endpoints
- [ ] Alterações em endpoints existentes

## 🧪 Testes
- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Postman collection atualizada

## ✅ Checklist
- [ ] Código revisado
- [ ] Logs adequados
- [ ] Documentação atualizada`,

  mrHotfix: `# 🚨 MR - Hotfix

## 🔥 Problema crítico
Descreva o problema que está causando impacto em produção.

## 🎯 Solução
- [ ] Correção aplicada
- [ ] Causa raiz identificada
- [ ] Prevenção implementada

## ⚡ Urgência
**Impacto:** Alto/Médio/Baixo
**Usuários afetados:** X%

## ✅ Checklist Hotfix
- [ ] Testado em ambiente similar à produção
- [ ] Rollback plan definido
- [ ] Stakeholders notificados`,

  mrRefactor: `# 🔧 MR - Refactor

## 📋 Motivação
Por que este refactor é necessário?

## 🎯 Objetivos
- [ ] Melhorar legibilidade
- [ ] Reduzir complexidade
- [ ] Otimizar performance
- [ ] Facilitar manutenção

## 📊 Métricas
**Antes:**
- Linhas de código: X
- Complexidade ciclomática: Y

**Depois:**
- Linhas de código: X
- Complexidade ciclomática: Y

## ✅ Checklist
- [ ] Funcionalidade mantida
- [ ] Testes passando
- [ ] Performance não degradada`,

  comentarios: `# 💬 Comentários - Template de Teste

## Cenários testados
- [ ] Criar comentário
- [ ] Editar comentário
- [ ] Excluir comentário
- [ ] Responder comentário

## Validações
- [ ] Campos obrigatórios
- [ ] Limite de caracteres
- [ ] Permissões de usuário

## Casos extremos
- [ ] Comentário vazio
- [ ] Texto muito longo
- [ ] Caracteres especiais`,

  widgetTarefas: `# 📋 Widget Tarefas - Template de Teste

## Funcionalidades testadas
- [ ] Listar tarefas
- [ ] Criar nova tarefa
- [ ] Marcar como concluída
- [ ] Editar tarefa
- [ ] Excluir tarefa

## Estados do widget
- [ ] Loading
- [ ] Vazio (sem tarefas)
- [ ] Com tarefas
- [ ] Erro na API

## Responsividade
- [ ] Desktop
- [ ] Mobile`,

  widgetAniversariantes: `# 🎂 Widget Aniversariantes - Template de Teste

## Funcionalidades testadas
- [ ] Listar aniversariantes do dia
- [ ] Listar próximos aniversários
- [ ] Filtro por período

## Estados do widget
- [ ] Loading
- [ ] Sem aniversariantes
- [ ] Com aniversariantes
- [ ] Erro na API

## Validações
- [ ] Data de nascimento
- [ ] Formato de exibição`,

  centralTarefas: `# 🏢 Central de Tarefas - Template de Teste

## Módulos testados
- [ ] Dashboard
- [ ] Lista de tarefas
- [ ] Filtros e busca
- [ ] Relatórios

## Permissões
- [ ] Usuário comum
- [ ] Administrador
- [ ] Gestor

## Integrações
- [ ] API de usuários
- [ ] Notificações
- [ ] Relatórios`,

  cadastroAusencia: `# 🏖️ Cadastro de Ausência - Template de Teste

## Fluxo completo
- [ ] Solicitar ausência
- [ ] Aprovação do gestor
- [ ] Notificações
- [ ] Histórico

## Tipos de ausência
- [ ] Férias
- [ ] Atestado médico
- [ ] Licença
- [ ] Falta justificada

## Validações
- [ ] Período válido
- [ ] Conflito de datas
- [ ] Saldo disponível`,

  apiTesting: `# 🔌 API Testing - Template

## Endpoints testados
- [ ] GET /api/resource
- [ ] POST /api/resource
- [ ] PUT /api/resource/:id
- [ ] DELETE /api/resource/:id

## Cenários de teste
- [ ] Dados válidos
- [ ] Dados inválidos
- [ ] Campos obrigatórios
- [ ] Limites de tamanho

## Status codes validados
- [ ] 200 - Success
- [ ] 201 - Created
- [ ] 400 - Bad Request
- [ ] 401 - Unauthorized
- [ ] 404 - Not Found
- [ ] 500 - Server Error`,

  securityTesting: `# 🔒 Security Testing - Template

## Vulnerabilidades testadas
- [ ] SQL Injection
- [ ] XSS (Cross-site scripting)
- [ ] CSRF (Cross-site request forgery)
- [ ] Authentication bypass
- [ ] Authorization flaws

## Validações de entrada
- [ ] Sanitização de dados
- [ ] Validação de tipos
- [ ] Escape de caracteres especiais

## Autenticação/Autorização
- [ ] Tokens válidos
- [ ] Tokens expirados
- [ ] Permissões de usuário
- [ ] Rate limiting`,

  performanceTesting: `# ⚡ Performance Testing

## Métricas coletadas
- [ ] Tempo de resposta
- [ ] Throughput (req/s)
- [ ] Uso de CPU
- [ ] Uso de memória

## Cenários de carga
- [ ] Carga normal
- [ ] Pico de carga
- [ ] Stress test`,

  mobileTesting: `# 📱 Mobile Testing

## Dispositivos testados
- [ ] iPhone
- [ ] Android
- [ ] Tablet

## Orientações
- [ ] Portrait
- [ ] Landscape

## Funcionalidades
- [ ] Touch gestures
- [ ] Scroll behavior`,

  unitTesting: `# 🧪 Unit Testing

## Testes unitários
- [ ] Funções puras
- [ ] Componentes isolados
- [ ] Casos extremos
- [ ] Mocks configurados

## Cobertura
- [ ] 80%+ cobertura
- [ ] Branches testados`,

  integrationTesting: `# 🔗 Integration Testing

## Integrações testadas
- [ ] API externa
- [ ] Banco de dados
- [ ] Sistema de filas
- [ ] Cache

## Cenários
- [ ] Fluxo completo
- [ ] Falha de comunicação`,

  e2eTesting: `# 🎭 E2E Testing

## Cenários testados
- [ ] Login completo
- [ ] Fluxo principal
- [ ] Checkout
- [ ] Cadastro usuário

## Browsers
- [ ] Chrome
- [ ] Firefox
- [ ] Safari`,

  loadTesting: `# 📊 Load Testing

## Cenários de carga
- [ ] 100 usuários simultâneos
- [ ] 500 usuários simultâneos
- [ ] 1000 usuários simultâneos

## Métricas
- [ ] Response time < 2s
- [ ] Error rate < 1%`,

  usabilityTesting: `# 👥 Usability Testing

## Testes de usabilidade
- [ ] Navegação intuitiva
- [ ] Formulários claros
- [ ] Feedback visual
- [ ] Acessibilidade

## Dispositivos
- [ ] Desktop
- [ ] Mobile`,

  regressionTesting: `# 🔄 Regression Testing

## Funcionalidades testadas
- [ ] Login/logout
- [ ] CRUD básico
- [ ] Relatórios
- [ ] Integrações

## Versões
- [ ] Versão anterior
- [ ] Versão atual`,

  smokeTesting: `# 💨 Smoke Testing

## Testes básicos
- [ ] Aplicação inicia
- [ ] Login funciona
- [ ] Páginas carregam
- [ ] APIs respondem

## Ambiente
- [ ] Desenvolvimento
- [ ] Homologação
- [ ] Produção`,

  accessibilityTesting: `# ♿ Accessibility Testing

## WCAG Guidelines
- [ ] Contraste de cores
- [ ] Navegação por teclado
- [ ] Screen readers
- [ ] Alt text em imagens

## Ferramentas
- [ ] axe-core
- [ ] Lighthouse
- [ ] NVDA`,

  crossBrowserTesting: `# 🌐 Cross Browser Testing

## Browsers testados
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] IE11 (se necessário)

## Funcionalidades
- [ ] Layout responsivo
- [ ] JavaScript
- [ ] CSS animations`,

  databaseTesting: `# 🗄️ Database Testing

## Operações testadas
- [ ] CRUD operations
- [ ] Transactions
- [ ] Constraints
- [ ] Triggers

## Performance
- [ ] Query optimization
- [ ] Index usage
- [ ] Connection pooling`
};