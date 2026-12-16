# Architecture

## Project Structure

- client/ - Frontend (React)
- server/ - Backend (Node.js + Express)
- docs/ - Documentation

## Client (Frontend)

- React + Vite
- Pages: Home, Login, Dashboard, Audit Report
- Role-based access: Admin, Auditor, Employee

## Server (Backend)

- Node.js + Express
- MongoDB database
- JWT Authentication
- REST API

## Main Flow

1. User Login (JWT)
2. Employee uploads evidence
3. Auditor reviews and scores
4. Admin views dashboard
5. Audit Report generated
