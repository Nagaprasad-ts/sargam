FROM php:8.3-cli

# Install system dependencies + Node.js + npm
RUN apt-get update && apt-get install -y --no-install-recommends \
        git \
        unzip \
        curl \
        libzip-dev \
        libicu-dev \
        libxml2-dev \
        libgd-dev \
        libonig-dev \
        libpng-dev \
        libjpeg62-turbo-dev \
        libfreetype6-dev \
        nodejs \
        npm \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install \
        bcmath \
        exif \
        gd \
        intl \
        mbstring \
        opcache \
        pcntl \
        pdo_mysql \
        xml \
        zip \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

COPY . .

# Setup environment
RUN cp .env.example .env

# Install PHP & Node dependencies
RUN composer install --optimize-autoloader --no-interaction --no-progress
RUN npm install

# Build frontend assets
RUN npm run build

# Generate app key
RUN php artisan key:generate --force

# Set permissions
RUN chmod -R 775 storage bootstrap/cache

# Create storage symlink
RUN php artisan storage:link --force

EXPOSE 8080

# Run migrations and start server at container startup (DB must be available)
CMD sh -c "php artisan migrate --force && \
           php artisan config:cache && \
           php artisan route:cache && \
           php artisan view:cache && \
           php artisan serve --host=0.0.0.0 --port=8080"
