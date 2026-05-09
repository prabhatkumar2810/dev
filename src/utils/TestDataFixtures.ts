/**
 * Test Data Fixtures
 * Centralized test data for use across test scenarios
 */

export const testDataFixtures = {
  validUsers: {
    standardUser: {
      email: 'standard.user@example.com',
      password: 'ValidPassword123!',
      firstName: 'John',
      lastName: 'Doe',
    },
    adminUser: {
      email: 'admin@example.com',
      password: 'AdminPassword123!',
      firstName: 'Admin',
      lastName: 'User',
    },
    testUser: {
      email: 'test@example.com',
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'User',
    },
  },

  invalidUsers: {
    wrongPassword: {
      email: 'valid@example.com',
      password: 'WrongPassword123!',
    },
    invalidEmail: {
      email: 'invalid-email',
      password: 'ValidPassword123!',
    },
    emptyCredentials: {
      email: '',
      password: '',
    },
    nullCredentials: {
      email: null,
      password: null,
    },
  },

  searchKeywords: ['automation', 'testing', 'playwright', 'cucumber', 'bdd'],

  specialCharacters: [
    '!@#$%^&*()',
    '<script>alert("XSS")</script>',
    'SELECT * FROM users',
    '../../etc/passwd',
  ],

  validEmails: [
    'user@example.com',
    'test.user@example.com',
    'user+tag@example.com',
    'user_123@example.com',
  ],

  invalidEmails: [
    'invalidemail',
    '@example.com',
    'user@',
    'user name@example.com',
    'user@.com',
  ],

  passwordPatterns: {
    valid: [
      'ValidPass123!',
      'SecurePassword123',
      'P@ssw0rd123',
      'Test12345!@#',
    ],
    invalid: [
      '123456', // Too simple
      'password', // No numbers
      'Pass123', // Too short
      '1234567890', // No letters
    ],
  },

  urls: {
    home: '/',
    login: '/login',
    register: '/register',
    dashboard: '/dashboard',
    profile: '/profile',
    settings: '/settings',
  },

  messages: {
    successMessages: {
      loginSuccess: 'Successfully logged in',
      registrationSuccess: 'Account created successfully',
      updateSuccess: 'Changes saved successfully',
      deleteSuccess: 'Item deleted successfully',
    },
    errorMessages: {
      invalidCredentials: 'Invalid email or password',
      emailExists: 'Email already registered',
      passwordMismatch: 'Passwords do not match',
      fieldRequired: 'This field is required',
      invalidEmail: 'Please enter a valid email address',
    },
  },

  timeouts: {
    short: 5000,
    medium: 15000,
    long: 30000,
    veryLong: 60000,
  },

  elementSelectors: {
    buttons: {
      login: 'button:has-text("Login")',
      logout: 'button:has-text("Logout")',
      register: 'button:has-text("Register")',
      submit: 'button[type="submit"]',
      cancel: 'button:has-text("Cancel")',
    },
    forms: {
      loginForm: '#login-form',
      registerForm: '#register-form',
      profileForm: '#profile-form',
    },
    inputs: {
      email: 'input[type="email"]',
      password: 'input[type="password"]',
      search: 'input[placeholder*="Search"]',
      firstName: 'input[name="firstName"]',
      lastName: 'input[name="lastName"]',
    },
  },

  apiEndpoints: {
    auth: '/api/auth',
    users: '/api/users',
    profile: '/api/profile',
    products: '/api/products',
    search: '/api/search',
  },

  responseStatuses: {
    success: 200,
    created: 201,
    badRequest: 400,
    unauthorized: 401,
    forbidden: 403,
    notFound: 404,
    serverError: 500,
  },

  waitTimes: {
    minimal: 100,
    short: 500,
    medium: 1000,
    long: 2000,
  },
};

export type TestData = typeof testDataFixtures;
