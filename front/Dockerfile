FROM node:18-alpine AS builder

# 1. Directorio de trabajo
WORKDIR /app

# 2. Copiar archivos de dependencias
COPY package.json package-lock.json* ./

# 3. Instalar dependencias
RUN npm install

# 4. Copiar todo el código (Asegurado en una sola línea)
COPY . .

# 5. Variables de entorno para el Build
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL

# 6. Crear archivos de configuración internos con la variable exacta que pide el código
RUN echo "VITE_API_URL=http://localhost:3000" > .env && \
    mkdir -p src/constants && \
    echo 'export const baseURL = "http://localhost:3000";' > src/constants/envFile.ts

# 7. Construir la aplicación
RUN npm run build

# --- Etapa de Producción ---
FROM nginx:alpine

# Escribimos la configuración de Nginx directamente para evitar errores de archivos externos
RUN printf 'server {\n\
    listen 80;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
    location /health {\n\
        access_log off;\n\
        return 200 "healthy\\n";\n\
        add_header Content-Type text/plain;\n\
    }\n\
}' > /etc/nginx/conf.d/default.conf

# Copiar el resultado del build desde la etapa anterior
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]