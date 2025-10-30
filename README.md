                                  🚀 Mini ConnectBooks – SaaS Simulation for E-commerce Accounting

This mini-project is a simulation of the financial core behind ConnectBooks, a SaaS platform that centralizes e-commerce marketplace data and synchronizes it with accounting systems like QuickBooks.

It was built to showcase clean .NET architecture (DDD + layered design), real-world system-to-system communication, and an Angular front-end consuming these APIs — all structured to resemble an actual SaaS ecosystem.

                                  🧩 Project Overview

The solution is composed of four independent but integrated modules, simulating a full SaaS environment:

Project	Tech	Description
Mini-ConnectBooks-API	.NET 8, Dapper, SQLite	Simulates the ConnectBooks backend. It receives marketplace data (Amazon, eBay), calculates totals, and exports results to QuickBooks.
Mini-ConnectBooks-Front	Angular	Dashboard that visualizes marketplace metrics and provides a one-click export to QuickBooks.
QuickBooks-Mock-API	.NET 8, Dapper, SQLite	Mimics QuickBooks receiving financial exports from ConnectBooks.
QuickBooks-Mock-Front	Angular	Displays and validates the imported accounting data.

Each piece communicates through HTTP REST APIs, mirroring how SaaS integrations work in the real world.

                                   ⚙️ Technologies & Architecture 🔧 Backend

                                   
                                            

.NET 8 (C#)

Dapper – lightweight micro ORM for performance and simplicity

SQLite – simulating MySQL for portability

Domain-Driven Design (DDD) + Clean Architecture

Layered dependency flow: Domain → Application → Infrastructure → Web

Swagger for API documentation

RESTful communication between microservices



                                                💻 Frontend

Angular

TypeScript

PrimeNG for UI components

TailwindCSS for responsive styling
