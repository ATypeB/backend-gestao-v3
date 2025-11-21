# backend-operadora-fase1

Versão funcional da Fase 1: Serviço de Gestão (ServicoGestao) conforme especificação da disciplina.

## O que inclui
- Endpoints da Fase 1
- Prisma + SQLite (schema.prisma)
- Script de população para popular 10 clientes, 5 planos e 5 assinaturas
- Instruções para rodar localmente

## Requisitos
- Node
- npm
- npx prisma

## Como executar

# 1. Instalar dependências
npm install

# 2. Gerar cliente Prisma e aplicar migração
npx prisma generate
npx prisma migrate dev --name init

# 3. Rodar população (popular banco de dados)
node src/seed/seeding.js

# 4. Rodar servidor
npm start

# O servidor ficará disponível em http://localhost:3000
# Endpoints
GET  /gerenciaplanos/clientes
GET  /gerenciaplanos/planos
POST /gerenciaplanos/assinaturas
PATCH /gerenciaplanos/planos/:idPlano
GET  /gerenciaplanos/assinaturas/:tipo
GET  /gerenciaplanos/asscli/:codcli
GET  /gerenciaplanos/assinaturaplano/:codplano

