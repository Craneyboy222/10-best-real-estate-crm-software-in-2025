export function generateTestUser(overrides = {}) {
  return {
    username: 'testuser',
    password: 'password',
    email: 'test@example.com',
    ...overrides,
  };
}

export function generateTestCRM(overrides = {}) {
  return {
    name: 'Test CRM',
    features: 'Feature list',
    pricing: 'Pricing info',
    rating: 4.5,
    ...overrides,
  };
}

export function generateTestReview(overrides = {}) {
  return {
    user_id: 1,
    crm_id: 1,
    rating: 5,
    review: 'Great CRM!',
    ...overrides,
  };
}