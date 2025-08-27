#!/bin/bash

# Database migration script for the enterprise application

# Run migrations using a migration tool such as Sequelize CLI or Knex.js
npx sequelize-cli db:migrate

# Output success message
echo "Database migrations applied successfully!"