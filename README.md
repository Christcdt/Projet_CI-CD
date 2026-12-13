# Projet CI/CD — App conteneurisée (Fly.io)

## Architecture du pipeline
Code → Tests (CI) → Build Image → Fly.io Registry → Déploiement automatique → Application accessible

## Prérequis
- Docker installé
- Compte Fly.io + `flyctl` installé et authentifié (`fly auth login`)

## Déclencher une publication
```bash
git tag v1.0.0
git push origin v1.0.0


## Architecture du pipeline
Code → Tests (CI) → Build Image Docker → Fly.io Registry → Déploiement automatique → Application accessible

## Prérequis
- Docker installé localement
- Compte Fly.io + `flyctl` installé et authentifié (`fly auth login`)

## Déclencher une publication
```bash
git tag v1.0.0
git push origin v1.0.0