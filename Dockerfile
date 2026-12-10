# EHE Cyber Range — a playful, interactive companion to Ethical Hacking Essentials v2.
# Build once, run anywhere, works offline:
#   docker build -t ehe-cyber-range .
#   docker run -d -p 8080:80 --name ehe ehe-cyber-range
# Then open http://localhost:8080

# ---- Stage 1: build the static site with Zensical (needs Python only at build time) ----
FROM python:3.13-slim AS build
WORKDIR /src
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY zensical.toml .
COPY docs ./docs
RUN zensical build

# ---- Stage 2: serve the plain HTML with nginx (tiny, no Python at runtime) ----
FROM nginx:1.27-alpine
LABEL org.opencontainers.image.title="EHE Cyber Range" \
      org.opencontainers.image.description="Interactive companion to Ethical Hacking Essentials v2 — simulations, labs and boss fights. Universitas Ciputra. For authorized educational use only."
COPY --from=build /src/site /usr/share/nginx/html
# nginx 1.27's built-in mime.types already serves .wasm, .js and .css correctly,
# which the in-browser SQLite (SQL-injection lab) needs.
EXPOSE 80
