FROM node:20.16.0-alpine3.19 AS build
WORKDIR /app
COPY ./package*.json ./
RUN npm install
RUN npx ngcc --properties es2023 browser module main --first-only --create-ivy-entry-points
COPY . .
RUN npm run build mf-shell --prod
FROM nginx:stable
COPY default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/mf-shell /usr/share/nginx/html
EXPOSE 4200
