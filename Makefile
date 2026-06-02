.PHONY: help install dev build lint test test-unit test-e2e clean push

help:
	@echo "MuonTickets Unpacked - Available Commands"
	@echo "========================================"
	@echo ""
	@echo "Setup & Installation:"
	@echo "  make install          Install dependencies"
	@echo ""
	@echo "Development:"
	@echo "  make dev              Start development server (localhost:3000)"
	@echo ""
	@echo "Building & Deployment:"
	@echo "  make build            Build for production"
	@echo "  make lint             Run ESLint code quality checks"
	@echo ""
	@echo "Testing:"
	@echo "  make test             Run all tests (unit + e2e)"
	@echo "  make test-unit        Run unit tests with Vitest"
	@echo "  make test-e2e         Run end-to-end tests with Playwright"
	@echo ""
	@echo "Repository Management:"
	@echo "  make push             Push to muontickets-unpacked repository"
	@echo "  make clean            Remove node_modules and build artifacts"
	@echo ""

install:
	npm install

dev:
	npm run dev

build:
	npm run build

lint:
	npm run lint

test: test-unit test-e2e

test-unit:
	npm run test:unit

test-e2e:
	npm run test:e2e

clean:
	rm -rf node_modules .next dist build .next

push:
	git push origin main
	git push https://github.com/muonium-ai/muontickets-unpacked.git main

.DEFAULT_GOAL := help
