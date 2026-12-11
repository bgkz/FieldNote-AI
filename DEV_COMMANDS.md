### BACKEND UND DATENBANK
docker compose up --build -d

API-Dokumentation: http://localhost:8000/docs

Migrationen nach dem ersten Start oder neuen Schemaänderungen ausführen:
docker compose exec backend alembic -c backend/alembic.ini upgrade head

Backend-Logs anzeigen:
docker compose logs -f backend

### DATENBANK
docker exec -it fieldnote-ai-db psql -U fieldnote -d fieldnote

### EXPO FRONTEND
docker compose up --build -d
docker compose logs -f frontend

Expo-Dev-Server: http://localhost:8081
Der Quellcode aus mobile wird eingebunden; Änderungen werden direkt übernommen.

Für Expo Go auf dem Handy in der .env im Projektstamm EXPO_HOST auf die
LAN-IP des PCs setzen (z. B. EXPO_HOST=192.168.178.20), danach:
docker compose up -d --force-recreate frontend

In Expo Go exp://<LAN-IP-des-PCs>:8081 öffnen. Handy und PC müssen im selben
Netzwerk sein. Die API-Adresse in mobile/src/config/api.ts muss ebenfalls
auf die LAN-IP des PCs mit Port 8000 zeigen.

Nach Änderungen an package.json oder package-lock.json:
docker compose up --build -d --renew-anon-volumes frontend
