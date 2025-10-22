import type {
  AuthService,
  RegisterRequest,
  User,
  AuthServiceConfig,
} from '@/types';
import TokenManager from '@/services/TokenManager';

/**
 * API-based implementation of AuthService
 * Uses fetch for HTTP requests
 */
export class ApiAuthService implements AuthService {
  private baseUrl: string;
  private tokenManager: TokenManager;

  constructor(config: AuthServiceConfig) {
    this.baseUrl = config.baseUrl || 'http://localhost:3000';
    this.tokenManager = TokenManager.getInstance();
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    // Implemented the makeRequest helper method
    // This should:
    // 1. Construct the full URL using this.baseUrl and endpoint
    const url = `${this.baseUrl}${endpoint}`;

    // 2. Set up default headers including 'Content-Type': 'application/json'
    const headers = {
      'Content-Type' : 'application/json',
      ...options.headers,
    };

    // 3. Use {credentials: 'include'} for session cookies
    // 4. Make the fetch request with the provided options
    const response = await fetch(url, {
        ...options,
        credentials: 'include',
        headers
      }
    );

    // 5. Handle non-ok responses by throwing an error with status and message
    if (!response.ok) {
      const errorText = await response.text();
      let error =  `HTTP Error: status ${response.status} ${errorText}`;
      throw new Error(error);
    }
    // 6. Return the parsed JSON response
    const data: T = await response.json();
    return data;

    // throw new Error('makeRequest method not implemented');
  }

  async login(username: string, password: string): Promise<User> {
    // Implemented login method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/auth/login`;
    // use makeRequest
    const response = await this.makeRequest<{ token: string; user: User }>(
      endpoint,
      {
        method: 'POST',
        body: JSON.stringify({username, password})
      }
    );
    
    // 2. Store the token using this.tokenManager.setToken(response.token)
    this.tokenManager.setToken(response.token);
    // 3. Return the user object
    return response.user;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('login method not implemented');
  }

  async register(userData: RegisterRequest): Promise<User> {
    // Implemented register method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/auth/register`
    // use makeRequest
    const response = await this.makeRequest<{ token: string; user: User }>(
      endpoint,
      {
        method: 'POST',
        body: JSON.stringify(userData)
      }
    );
    // 2. Store the token using this.tokenManager.setToken(response.token)
    this.tokenManager.setToken(response.token)
    // 3. Return the user object
    return response.user;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('register method not implemented');
  }

  async logout(): Promise<void> {
    // Implemented logout method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/auth/logout`;
    // use makeRequest
    try { 
      await this.makeRequest<{ message: string }>(
        endpoint,
        {
          method: 'POST',
          // nothing in the body
        }
      );
    } catch (error) {
      // 2. Handle errors gracefully (continue with logout even if API call fails)
      // log the error but don't throw - we want to clear local state regardless
      console.error('Logout API call failed:', error, 'Continuing with logout...');
    }
    // 3. Clear the token using this.tokenManager.clearToken()
    this.tokenManager.clearToken();
    return;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('logout method not implemented');
  }

  async refreshToken(): Promise<User> {
    // Implemented refreshToken method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/auth/refresh`;
    // use makeRequest
    const response = await this.makeRequest<{ token: string; user: User }>(
      endpoint,
      {
        method: 'POST',
        // nothing needed in body
      }
    );

    // 3. Update the stored token using this.tokenManager.setToken(response.token)
    this.tokenManager.setToken(response.token);
    // 4. Return the user object
    return response.user;
    // See API_SPECIFICATION.md for endpoint details

    //throw new Error('refreshToken method not implemented');
  }

  async getCurrentUser(): Promise<User | null> {
    // Implemented getCurrentUser method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/auth/me`;
    // use makeRequest
    try {
      const response = await this.makeRequest<User>(
        endpoint,
        {
          method: 'GET',
          // nothing needed in body
        }
      );
      // 2. Return the user object if successful
      return response;
    } catch (error) {
      // 3. If the request fails (e.g., session invalid), clear the token and return null
      this.tokenManager.clearToken();
      return null;
    }
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getCurrentUser method not implemented');
  }
}
