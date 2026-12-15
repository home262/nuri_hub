# ---- Stage 1: build the React frontend ----
# vite.config.ts writes the build to ../src/main/resources/static,
# so Spring Boot serves the website and the API from one app.
FROM node:22-alpine AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ---- Stage 2: build the Spring Boot jar ----
FROM maven:3.9-eclipse-temurin-25 AS backend
WORKDIR /app
COPY pom.xml .
RUN mvn -B -q dependency:go-offline
COPY src ./src
COPY --from=frontend /app/src/main/resources/static ./src/main/resources/static
RUN mvn -B -q -DskipTests package

# ---- Stage 3: small runtime image ----
FROM eclipse-temurin:25-jre
WORKDIR /app
COPY --from=backend /app/target/backend-0.0.1-SNAPSHOT.jar app.jar
RUN mkdir -p /app/data
ENV NURIHUB_DB_PATH=/app/data/nurihub.db
EXPOSE 8080
# Hosting platforms give the port in $PORT. Memory flags keep it inside a 512 MB free instance.
ENTRYPOINT ["sh", "-c", "SERVER_PORT=${PORT:-8080} exec java -Xmx320m -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -jar app.jar"]
