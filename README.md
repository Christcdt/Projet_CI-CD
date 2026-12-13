# Projet CI/CD - Application Node.js Dockerisée

## Lien vers le projet :
https://projet-ci-cd.fly.dev/

## 1. Objectif du projet
Ce projet met en place une chaîne CI/CD complète pour automatiser la validation, la construction et le déploiement d'une application web conteneurisée (Node.js/Express). L'application expose une route principale (`/`) et une route de santé (`/health`).

## 2. Architecture et outils
- **Application** : Node.js avec Express.
- **Conteneurisation** : Docker.
- **Intégration & Déploiement Continus (CI/CD)** : GitHub Actions.
- **Registre d'images** : GitHub Container Registry.
- **Hébergement** : Fly.io.

## 3. Fonctionnement du pipeline (Workflows)

Le projet repose sur 3 workflows automatisés dans `.github/workflows/` :

1. **CI (`ci.yml`)** : À chaque `push` ou `pull_request` sur `main`, lance les tests unitaires (`npm test`) et vérifie que l'image Docker se construit correctement. Si un test échoue, la suite du processus est bloquée.
2. **Release (`release.yml`)** : Déclenché lors de la création d'un tag Git (ex: `v1.0.0`). Il lance les tests, construit l'image Docker et la publie dans le registre GHCR avec le numéro de version.
3. **Deploy (`deploy.yml`)** : Déclenché après le succès du workflow de Release. Il récupère l'image versionnée depuis GHCR et la déploie automatiquement sur Fly.io.

## 4. Gestion des secrets et sécurités
Les identifiants ne sont jamais exposés dans le code. Le pipeline utilise les secrets GitHub suivants :
- `GITHUB_TOKEN` : Fourni automatiquement par GitHub pour publier l'image.
- `FLY_API_TOKEN` : Token de déploiement sécurisé pour autoriser GitHub Actions à déployer sur le compte Fly.io.

## 5. Procédures

### Déclencher une nouvelle publication (Release)
Pour mettre en production une nouvelle version de l'application, il suffit de créer et pousser un tag Git :
```bash
git tag v1.1.0
git push origin v1.1.0