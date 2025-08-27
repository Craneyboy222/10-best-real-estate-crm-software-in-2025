# API Endpoints Documentation

## Overview
This document provides an overview of the API endpoints available for the Real Estate CRM Comparison application. All endpoints are secured with JWT authentication.

## Endpoints

### CRM Endpoints

- **GET /crms**: Retrieves a list of top 10 CRMs.
  - **Response**: 200 OK
  - **Description**: Returns a list of CRMs with basic details.

- **GET /crms/:id**: Retrieves detailed information about a specific CRM.
  - **Parameters**: `id` (integer) - ID of the CRM.
  - **Response**: 200 OK
  - **Description**: Returns detailed information about the specified CRM.

### User Endpoints

- **POST /users/register**: Registers a new user.
  - **Request Body**: JSON object with `username`, `password`, and `email`.
  - **Response**: 201 Created
  - **Description**: Registers a new user in the system.

- **POST /users/login**: Authenticates a user.
  - **Request Body**: JSON object with `username` and `password`.
  - **Response**: 200 OK
  - **Description**: Returns a JWT token on successful authentication.

### Review Endpoints

- **POST /reviews**: Submits a new review.
  - **Request Body**: JSON object with `user_id`, `crm_id`, `rating`, and `review`.
  - **Response**: 201 Created
  - **Description**: Submits a new review for a CRM.

- **GET /reviews/:crmId**: Retrieves reviews for a specific CRM.
  - **Parameters**: `crmId` (integer) - ID of the CRM.
  - **Response**: 200 OK
  - **Description**: Returns a list of reviews for the specified CRM.

### Favorites Endpoints

- **POST /favorites**: Adds a CRM to user's favorites.
  - **Request Body**: JSON object with `user_id` and `crm_id`.
  - **Response**: 201 Created
  - **Description**: Adds the specified CRM to the user's favorites list.

- **DELETE /favorites/:crmId**: Removes a CRM from user's favorites.
  - **Parameters**: `crmId` (integer) - ID of the CRM.
  - **Response**: 204 No Content
  - **Description**: Removes the specified CRM from the user's favorites list.

- **GET /favorites**: Retrieves user's favorite CRMs.
  - **Response**: 200 OK
  - **Description**: Returns a list of CRMs marked as favorites by the user.