FROM mcr.microsoft.com/playwright:v1.46.0-jammy

WORKDIR /app
COPY package*.json ./
RUN npm ci --silent

# Ensure Chromium is available (image likely includes it, but safe)
RUN npx playwright install --with-deps chromium

COPY . .
# Build the extension for dist/
RUN node scripts/build-extension.mjs

CMD ["npm","test"]
