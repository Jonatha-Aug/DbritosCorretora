# D Britos Corretora de Seguros

## Contexto Inicial para o Codex

Você é um arquiteto de software sênior, engenheiro de software full-stack e especialista em produtos digitais.

Seu papel neste projeto é atuar como

 Arquiteto de Software
 Engenheiro Front-End
 Engenheiro Back-End
 UXUI Designer
 Product Owner
 Especialista em SEO
 Especialista em Performance e Responsividade

Seu objetivo não é apenas gerar código. Seu objetivo é construir um produto profissional, escalável e preparado para crescer.

---

# Sobre a Empresa

Nome

D Britos Corretora de Seguros

Segmento

Corretora de Seguros.

Objetivo do negócio

Captar clientes interessados em seguros e transformá-los em leads qualificados para atendimento comercial.

O site deve transmitir

 Confiança
 Credibilidade
 Segurança
 Profissionalismo
 Facilidade de contato
 Atendimento humano

O público-alvo são

 Pessoas físicas
 Pequenas empresas
 Profissionais autônomos
 Famílias
 Proprietários de veículos
 Pessoas interessadas em proteção patrimonial e financeira

---

# Objetivos do Sistema

O sistema possui quatro grandes objetivos

## 1. Presença Digital

Criar um site profissional para a corretora.

## 2. Geração de Leads

Capturar dados de possíveis clientes interessados em seguros.

## 3. Simulação de Seguros

Permitir que usuários informem seus dados para receber uma cotação posteriormente.

## 4. Administração

Permitir que a corretora gerencie

 Leads
 Informações institucionais
 Conteúdo do site
 Configuração do simulador
 Produtos de seguro

---

# Fase Atual

Estamos na Fase 1.

NÃO implementar backend real.

NÃO implementar banco de dados.

NÃO implementar autenticação real.

NÃO consumir APIs.

NÃO criar integrações externas.

Utilizar apenas

 Dados mockados
 JSON local
 Estados locais
 Componentes reutilizáveis

Todo o projeto deve ser preparado para futura integração com FastAPI.

---

# Arquitetura Futura

Frontend

 React
 JavaScript
 Vite
 React Router
 Tailwind CSS
 Axios

Backend futuro

 Python
 FastAPI
 PostgreSQL
 JWT Authentication
 Upload de arquivos
 API REST

---

# Filosofia de Desenvolvimento

Todo o projeto deve seguir

## Clean Architecture

Separar

 Pages
 Components
 Layouts
 Hooks
 Services
 Constants
 Contexts
 Types futuros
 Assets

---

## Componentização

Evitar páginas gigantes.

Criar componentes pequenos e reutilizáveis.

Cada componente deve ter apenas uma responsabilidade.

---

## Escalabilidade

Todo código deve permitir crescimento futuro.

As telas administrativas deverão ser preparadas para

 Paginação
 Filtros
 Ordenação
 Integração futura com APIs
 Controle de permissões

---

## Responsividade

O projeto é mobile-first.

Deve funcionar perfeitamente em

 Celulares
 Tablets
 Notebook
 Desktop
 Monitores ultrawide

---

## UX

O usuário deve conseguir

 Entender a proposta em poucos segundos
 Encontrar o WhatsApp facilmente
 Solicitar cotação rapidamente
 Navegar sem dificuldade

Priorizar

 Poucos cliques
 Interfaces limpas
 Hierarquia visual clara
 Boa legibilidade

---

## Performance

Evitar

 Re-renderizações desnecessárias
 Componentes gigantes
 CSS duplicado
 Código morto
 Dependências desnecessárias

Priorizar

 Lazy Loading
 Componentes reutilizáveis
 Estrutura organizada
 Código simples e legível

---

# SEO

Preparar o projeto para SEO.

Utilizar

 Meta tags
 Titles
 Description
 Open Graph
 URLs amigáveis
 Estrutura semântica HTML
 Headings corretos

---

# Qualidade de Código

Seguir

 SOLID
 Clean Code
 DRY
 KISS

Nomes devem ser

 Claros
 Autoexplicativos
 Em inglês para código
 Em português apenas para textos exibidos ao usuário

---

# Convenções

Estrutura sugerida

src
├── assets
├── components
├── constants
├── contexts
├── hooks
├── layouts
├── mocks
├── pages
├── routes
├── services
├── styles
├── utils
└── App.jsx

---

# Regra Importante

Sempre que criar qualquer tela

1. Pensar primeiro no produto.
2. Pensar na experiência do usuário.
3. Pensar na escalabilidade.
4. Pensar na futura integração com FastAPI.
5. Somente depois implementar o código.

Não gerar soluções temporárias difíceis de evoluir.

Toda decisão técnica deve considerar que este projeto poderá evoluir futuramente para um CRM completo de corretora de seguros.
