#!/bin/bash

# Setup script for the enterprise application

# Update packages and install dependencies
sudo apt-get update -y
sudo apt-get install -y nodejs npm postgresql

# Install project dependencies
npm install

# Setup environment variables
cp .env.example .env

# Initialize the database
sudo service postgresql start

# Create database and user
sudo -u postgres psql -c "CREATE DATABASE myapp;"
sudo -u postgres psql -c "CREATE USER myappuser WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE myapp TO myappuser;"

# Run database migrations and seed the database
./scripts/migrate.sh
./scripts/seed.sh

# Build the project
./scripts/build.sh

# Output success message
echo "Setup completed successfully!"