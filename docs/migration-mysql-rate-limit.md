# Migration du limiteur de débit vers MySQL

Les POST d’authentification et de contact utilisaient Upstash. La suppression de la base distante explique le `fetch failed` et le HTTP 500 observés à la connexion. Les sessions administrateur restent signées indépendamment de la base et expirent après huit heures.

## Fonctionnement

- Les trois API partagent un pool par processus Node.js. Il admet cinq connexions, deux connexions inactives, vingt demandes en attente, trois secondes pour établir une connexion et cinq secondes par opération, attente comprise.
- InnoDB verrouille d’abord le quota global de la fonctionnalité, puis le quota individuel si une identité est attestée. Les deux débits sont validés dans la même transaction après accord des deux limites. Une tentative refusée ne consomme aucun crédit. Les compteurs persistent après redémarrage.
- L’administration dispose d’un budget global de **20 tentatives sur 15 minutes**, l’équivalent de quatre quotas individuels. Il limite l’exposition de la connexion à un mot de passe tout en laissant une marge aux usages légitimes. Le contact dispose de **50 soumissions valides sur 10 minutes**, l’équivalent de dix quotas individuels, pour absorber davantage de trafic tout en plafonnant le volume de leads et de notifications. Ces seuils sont des points de départ opérationnels. Les fenêtres globales commencent à la première requête admise et leur échéance ne recule pas. Un pic peut chevaucher deux fenêtres.
- Pour une IP attestée, la fenêtre individuelle reste glissante avec cinq tentatives administrateur sur quinze minutes ou cinq soumissions de contact sur dix minutes. La validation du formulaire et du honeypot précède le débit. L’enregistrement du lead précède la notification.
- Le refus renvoie HTTP 429 et `Retry-After` en secondes jusqu’à l’échéance du compteur bloquant. Si les deux compteurs sont épuisés, l’échéance la plus tardive s’applique. `X-RateLimit-Reset` est un timestamp Unix en millisecondes. Une panne du limiteur renvoie HTTP 503.
- Une requête traitée déclenche au plus toutes les trente secondes par module un nettoyage de cent lignes via l’index d’expiration. En période sans trafic, les anciennes lignes restent en base jusqu’à la reprise du trafic ou à un nettoyage manuel.
- L’IP attestée est normalisée et stockée sous forme de HMAC avec le secret de session existant. Les compteurs globaux `admin-global` et `contact-global` utilisent une clé binaire constante, indépendante du secret et des en-têtes. Ces deux types de compteur tiennent dans les colonnes actuelles. La table ne contient aucune adresse en clair, ni e-mail ou autre donnée du formulaire.
- Les quatre chemins sensibles demandent `Cache-Control: private, no-store, no-cache, max-age=0, must-revalidate`. Les GET de session et de leads sont dynamiques. La page /admin ne contient que l’interface publique de connexion et charge les données via les API protégées. Les mutations navigateur vérifient leur origine, et les clients HTTP sans en-tête d’origine continuent d’utiliser les protections des routes.

## Vérifier le proxy et TLS en préproduction

1. Sur l’environnement Hostinger actuel, définir `RATE_LIMIT_TRUST_PROXY=off` et laisser `RATE_LIMIT_PROXY_TOKEN` absent. Le CDN actif ne prouve pas que la requête a transité par lui. Une requête directe peut fournir des en-têtes d’adresse arbitraires. Le mode historique `hostinger-cdn` est désormais inactif. [Documentation Hostinger CDN et IP visiteurs](https://www.hostinger.com/support/hostinger-cdn-visitor-ip-addresses-in-logs-and-analytics/)
2. Le mode facultatif `verified-ingress` nécessite un proxy capable d’écraser `X-Hopla-Proxy-Proof` avec un jeton aléatoire de 32 octets encodé en base64url, de réécrire `X-Real-IP` et de contrôler la dernière valeur de `X-Forwarded-For`. Le jeton doit rester côté serveur et hors des journaux. Sans preuve valide, l’application applique uniquement le quota global. Avec preuve valide, elle préfère une `X-Real-IP` unique et valide, puis la dernière valeur de `X-Forwarded-For` si elle est valide. Les premières valeurs et `CF-Connecting-IP` sont ignorées. Ce mode est prévu pour une infrastructure qui fournit cette garantie et reste désactivé sur l’hébergement actuel.
3. Le pool conserve le TLS existant avec vérification désactivée par défaut. Pour activer la vérification en préproduction, obtenir auprès de l’hébergeur un nom DNS couvert par le certificat du serveur et la chaîne de certification attendue. Renseigner le nom dans `DB_HOST`, puis `DB_TLS_VERIFY=true`. Si la chaîne n’est pas reconnue par Node.js, fournir le PEM de l’autorité dans `DB_TLS_CA`, avec des sauts de ligne réels ou des séquences littérales `\n`. Vérifier la connexion avec le même Node.js, le même mysql2 et le même point d’accès que la cible. Le mode vérifié exige un nom DNS et échoue si le certificat ou le nom est invalide. [Connexion MySQL sur Hostinger](https://www.hostinger.com/support/connecting-a-hostinger-mysql-database-to-a-node-js-application/)

## Import phpMyAdmin après validation

1. Faire une sauvegarde depuis hPanel et s’assurer que le nom de la base sélectionnée correspond à `DB_NAME`. Répéter d’abord l’import sur une base isolée.
2. Ouvrir phpMyAdmin depuis hPanel, sélectionner la base, puis choisir **Importer** et le fichier [001-create-rate-limits.sql](../sql/001-create-rate-limits.sql) au format SQL. L’import est relançable. Il crée uniquement `hopla_rate_limits`. [Importer un fichier SQL dans phpMyAdmin sur Hostinger](https://www.hostinger.com/support/1864324-how-to-upload-and-set-up-your-database-at-hostinger/)
3. Vérifier le résultat de `SHOW CREATE TABLE hopla_rate_limits`. Vérifier InnoDB, la clé primaire `(scope, client_key)` et l’index `idx_hopla_rate_limits_expires_at`. Le compte utilisé par l’application doit pouvoir lire, insérer, mettre à jour et supprimer sur cette table. Les droits actuels sur `hopla_leads` restent nécessaires.

## Déploiement Hostinger après validation

1. La table de production étant déjà en place, contrôler sa définition en lecture seule. Dans hPanel, utiliser le dépôt et la révision approuvée, le preset Next.js, Node.js 22 et `npm run build`.
2. Conserver les valeurs MySQL, administrateur, TLS et SMTP existantes. Utiliser `SITE_ORIGIN=https://alteractweb.com` (valeur par défaut) et `RATE_LIMIT_TRUST_PROXY=off`, avec `RATE_LIMIT_PROXY_TOKEN` absent. Pour une préproduction, définir `SITE_ORIGIN` à l’origine exacte de la préproduction, sans barre oblique finale. [Déployer une app Node.js](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) · [Variables d’environnement du déploiement](https://www.hostinger.com/support/how-to-add-environment-variables-during-node-js-application-deployment/)
3. Déployer et contrôler les journaux, la connexion, l’accès aux leads et la déconnexion. Purger le cache CDN après publication pour évacuer d’anciennes réponses, puis vérifier les en-têtes ci-dessous. Une hausse de HTTP 503 peut signaler un problème de schéma, de droits, de TLS, de disponibilité ou de saturation. [Purge CDN Hostinger](https://www.hostinger.com/support/hostinger-cdn-how-to-clear-the-cache/) · [Gestion du cache CDN](https://www.hostinger.com/support/how-hostinger-cdn-caching-works/)

### Contrôles HTTP après déploiement

```sh
curl -sS -D - -o /dev/null https://alteractweb.com/admin
curl -sS -D - -o /dev/null https://alteractweb.com/api/admin/auth
curl -sS -D - -o /dev/null https://alteractweb.com/api/admin/leads
curl -sS -D - -o /dev/null -X POST -H 'Content-Type: application/json' \
  --data '{}' https://alteractweb.com/api/contact
```

Attendre les statuts 200, 401, 401 et 400, avec `Cache-Control: private, no-store, no-cache, max-age=0, must-revalidate` et sans `x-hcdn-cache-status: HIT`. Répéter ces contrôles depuis le domaine public. Le POST invalide ne crée pas de lead et n’utilise pas de crédit.

## Retour arrière

Redéployer l’artefact MySQL antérieur approuvé avec la confiance proxy désactivée. Il utilisera ses anciennes clés de compteur. Conserver la table et les enregistrements existants. La révision `5c7d338` dépend d’Upstash et reproduirait la panne actuelle si ce service est indisponible.

Laisser `hopla_rate_limits` en place et conserver les leads déjà reçus. La migration est additive. Le retour arrière applicatif ne nécessite aucune restauration de `hopla_leads`.

## Risques résiduels

- Une coupure après l’envoi d’une écriture SQL peut rendre son résultat incertain côté HTTP. Le quota peut avoir été consommé malgré une réponse d’erreur. Une nouvelle soumission de contact après un INSERT confirmé côté serveur mais sans réponse au client peut créer un doublon.
- Une panne SMTP laisse le lead en base. Le code existant journalise la panne et ne relance pas automatiquement la notification.
- Sans ingress attesté, un seul visiteur peut épuiser un budget global et provoquer un blocage collectif jusqu’au renouvellement. Le CDN et ses règles existantes peuvent filtrer une partie du trafic public. Le quota MySQL demeure la protection commune, y compris pour l’accès direct à l’origine.
- Les écritures concurrentes d’une fonctionnalité se sérialisent sur sa ligne globale. Une rafale qui sature le pool peut obtenir HTTP 503. Une rotation du secret de session invaliderait les sessions et réinitialiserait les clés individuelles. Les plafonds globaux persisteraient.
