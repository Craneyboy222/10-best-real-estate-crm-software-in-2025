#!/bin/bash

# Deployment script for the enterprise application

# Pull the latest changes from the repository
git pull origin main

# Install any new dependencies
npm install

# Build the project
./scripts/build.sh

# Restart the application
pm run start

# Output success message
echo "Deployment completed successfully!"