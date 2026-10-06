#!/usr/bin/env bash
# ==============================================================================
# Automated Apache & PM2 Setup Script for divanshutora.in
# Run this on your Ubuntu/Debian VPS / server with: sudo bash setup-apache.sh
# ==============================================================================

set -e

echo ">>> [1/6] Installing dependencies (Apache2, Certbot, PM2)..."
apt-get update
apt-get install -y apache2 certbot python3-certbot-apache

# Install PM2 if node/npm exists
if command -v npm &> /dev/null; then
    npm install -g pm2
fi

echo ">>> [2/6] Enabling required Apache modules..."
a2enmod rewrite
a2enmod proxy
a2enmod proxy_http
a2enmod headers
a2enmod ssl

echo ">>> [3/6] Copying VirtualHost configuration..."
cp ./apache/divanshutora.in.conf /etc/apache2/sites-available/divanshutora.in.conf

echo ">>> [4/6] Enabling site..."
a2ensite divanshutora.in.conf
a2dissite 000-default.conf || true

echo ">>> [5/6] Testing Apache syntax..."
apache2ctl configtest

echo ">>> [6/6] Reloading Apache..."
systemctl restart apache2

echo "=============================================================================="
echo " Apache configuration is active!"
echo " If you haven't issued SSL certificates yet, run:"
echo "   sudo certbot --apache -d divanshutora.in -d www.divanshutora.in"
echo ""
echo " To start your Next.js app with PM2:"
echo "   npm install"
echo "   npm run build"
echo "   pm2 start ecosystem.config.js"
echo "   pm2 save && pm2 startup"
echo "=============================================================================="
