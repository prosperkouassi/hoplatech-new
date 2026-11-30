# Validation locale de la migration MySQL

Les deux suites utilisent MariaDB 11.4 sur `localhost:43397` avec TLS et le répertoire isolé `node_modules/.cache/hopla-rate-test/data-final`. Toute connexion à la base Hostinger de production est interdite pour ces suites. La fixture vérifie la résolution de `localhost` et l’identité de l’instance avant de modifier les tables du schéma `hopla_rate_fixture`. Lancer les suites successivement. Elles réinitialisent leurs données fictives et un verrou MariaDB empêche leur exécution concurrente. Les destinataires utilisent le domaine réservé `.test` et le serveur SMTP simulé écoute uniquement en local.

Fournir `HOPLA_TEST_DB_PASSWORD` dans l’environnement du terminal avec le mot de passe **de la fixture locale**. `HOPLA_TEST_DB_USER` permet de préciser le compte local si nécessaire. `HOPLA_TEST_DB_CA_FILE` permet d’indiquer le chemin du certificat CA local si celui-ci se trouve ailleurs que dans le cache de la fixture. Conserver les identifiants, certificats et données hors de Git.

```powershell
npm.cmd install
npx.cmd playwright install chromium
npm.cmd run build
npm.cmd run test:integration
npm.cmd run test:e2e
```

Éviter `npm ci` dans cet espace tant que `data-final` se trouve sous `node_modules`. Cette commande recrée le répertoire des dépendances.

Pour isoler un scénario HTTP, passer un motif de nom au lanceur Node. Pour isoler un parcours Chromium, passer `--grep` à Playwright.

```powershell
node --test --test-name-pattern="SMTP" tests/integration/http.test.mjs
npm.cmd run test:e2e -- --grep "contact"
```

## Blocage du script historique

La fixture contenait cinq leads et les compteurs attendus à la fin des soumissions de contact. La ligne sentinelle que le script insérait après son premier arrêt de Next.js était absente. Sur un enfant Node isolé et possédé par le lanceur, `taskkill /T /F` a renvoyé le code 1 et « Accès refusé », sans événement `exit`. Le script ignorait ce code et pouvait attendre indéfiniment cet événement. Avec `next start`, le lanceur peut arrêter directement le processus enfant et borner l’attente. Les requêtes HTTP, l’amorçage de Next.js et les opérations SQL de la fixture ont des délais explicites. La fermeture SMTP détruit les sockets encore ouverts.

## Risque de quota global

Un compteur de test préchargé au plafond permet de vérifier le refus HTTP 429, l’échéance annoncée et la reprise après expiration. En mode Hostinger `off`, le budget est partagé entre tous les visiteurs de la fonctionnalité. Son épuisement peut rendre indisponible la connexion ou le formulaire jusqu’à la fin de la fenêtre. Un filtrage en amont des accès administrateur, un filtrage ou challenge pour le formulaire et des alertes sur les 429 et 503 peuvent limiter l’impact. Un proxy attesté peut réactiver les quotas individuels si l’hébergement permet de protéger l’accès direct à l’origine. Le quota global subsiste dans ce mode.

Les paramètres de publication sont décrits dans [la procédure Hostinger](migration-mysql-rate-limit.md).
