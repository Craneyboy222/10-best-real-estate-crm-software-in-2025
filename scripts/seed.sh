#!/bin/bash

# Database seeding script for the enterprise application

# Seed the database with initial data using a seeder tool
npx sequelize-cli db:seed:all

# Output success message
echo "Database seeding completed successfully!"