# Étape de build
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Étape de production
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

# S'assurer que les types MIME sont corrects
RUN cp /etc/nginx/mime.types /etc/nginx/mime.types.backup

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]