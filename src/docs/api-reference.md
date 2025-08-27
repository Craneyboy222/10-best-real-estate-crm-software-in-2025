# API Reference

This document details the API endpoints, request formats, and response structures for the Real Estate CRM Comparison application.

## Authentication
- All endpoints require JWT authentication unless specified otherwise.
- Include the token in the `Authorization` header as `Bearer <token>`.

## Endpoints

### CRM Endpoints

#### GET /crms
- **Description**: Fetches a list of top 10 CRMs.
- **Response**:
  ```json
  [
    {
      "id": 1,
      "name": "CRM Name",
      "features": "Feature list",
      "pricing": "Pricing details",
      "rating": 4.5
    }
  ]
  ```

#### GET /crms/:id
- **Description**: Fetches details for a specific CRM.
- **Response**:
  ```json
  {
    "id": 1,
    "name": "CRM Name",
    "features": "Detailed feature list",
    "pricing": "Comprehensive pricing details",
    "rating": 4.5
  }
  ```

### User Endpoints

#### POST /users/register
- **Description**: Registers a new user.
- **Request Body**:
  ```json
  {
    "username": "newuser",
    "password": "password123",
    "email": "user@example.com"
  }
  ```
- **Response**:
  - `201 Created`

#### POST /users/login
- **Description**: Authenticates a user and returns a token.
- **Request Body**:
  ```json
  {
    "username": "newuser",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### Review Endpoints

#### POST /reviews
- **Description**: Submits a new review.
- **Request Body**:
  ```json
  {
    "user_id": 1,
    "crm_id": 2,
    "rating": 5,
    "review": "Excellent CRM!"
  }
  ```
- **Response**:
  - `201 Created`

#### GET /reviews/:crmId
- **Description**: Fetches reviews for a specific CRM.
- **Response**:
  ```json
  [
    {
      "user_id": 1,
      "crm_id": 2,
      "rating": 5,
      "review": "Excellent CRM!"
    }
  ]
  ```

### Favorites Endpoints

#### POST /favorites
- **Description**: Adds a CRM to user's favorites.
- **Request Body**:
  ```json
  {
    "user_id": 1,
    "crm_id": 2
  }
  ```
- **Response**:
  - `201 Created`

#### DELETE /favorites/:crmId
- **Description**: Removes a CRM from user's favorites.
- **Response**:
  - `204 No Content`

#### GET /favorites
- **Description**: Retrieves user's favorite CRMs.
- **Response**:
  ```json
  [
    {
      "id": 2,
      "name": "Favorite CRM",
      "features": "Features of favorite CRM",
      "pricing": "Pricing of favorite CRM",
      "rating": 4.7
    }
  ]
  ```