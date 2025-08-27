#!/bin/bash

# Build script for the enterprise application

# Build the frontend
npm run build:frontend

# Build the backend
npm run build:backend

# Output success message
echo "Build completed successfully!"