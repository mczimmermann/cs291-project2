import type { ChatService } from '@/types';
import type {
  Conversation,
  CreateConversationRequest,
  UpdateConversationRequest,
  Message,
  SendMessageRequest,
  ExpertProfile,
  ExpertQueue,
  ExpertAssignment,
  UpdateExpertProfileRequest,
} from '@/types';
import TokenManager from '@/services/TokenManager';

interface ApiChatServiceConfig {
  baseUrl: string;
  timeout: number;
  retryAttempts: number;
}

/**
 * API implementation of ChatService for production use
 * Uses fetch for HTTP requests
 */
export class ApiChatService implements ChatService {
  private baseUrl: string;
  private tokenManager: TokenManager;

  constructor(config: ApiChatServiceConfig) {
    this.baseUrl = config.baseUrl;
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
    // 2. Get the token using this.tokenManager.getToken()
    const token = this.tokenManager.getToken()
    // 3. Set up default headers including 'Content-Type': 'application/json'
    // 4. Add Authorization header with Bearer token if token exists
    const headers = {
      'Content-Type' : 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };
    // 5. Make the fetch request with the provided options
    const response = await fetch(url, {
      ...options,
      credentials: 'include',
      headers
      }
    );
    // 6. Handle non-ok responses by throwing an error with status and message
    if (!response.ok) {
      let error =  `HTTP Error: status ${response.status}`;
      throw new Error(error);
    }
    // 7. Return the parsed JSON response
    const data: T = await response.json();
    return data;

    // throw new Error('makeRequest method not implemented');
  }

  // Conversations
  async getConversations(): Promise<Conversation[]> {
    // Implemented getConversations method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/conversations`;
    // use makeRequest
    const response = await this.makeRequest<Conversation[]>(
      endpoint,
      {
        method: 'GET',
        // no body needed
      }
    );
    // 2. Return the array of conversations
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getConversations method not implemented');
  }

  async getConversation(_id: string): Promise<Conversation> {
    // Implemented getConversation method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/conversations/${_id}`;
    // use makeRequest
    const response = await this.makeRequest<Conversation>(
      endpoint,
      {
        method: 'GET',
        // no body needed
      }
    );
    // 2. Return the conversation object
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getConversation method not implemented');
  }

  async createConversation(
    request: CreateConversationRequest
  ): Promise<Conversation> {
    // Implemented createConversation method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/conversations`;
    // use makeRequest
    const response = await this.makeRequest<Conversation>(
      endpoint,
      {
        method: 'POST',
        body: JSON.stringify({ title: request.title })
      }
    );
    // 2. Return the created conversation object
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('createConversation method not implemented');
  }

  async updateConversation(
    id: string,
    request: UpdateConversationRequest
  ): Promise<Conversation> {
    // SKIP, not currently used by application

    throw new Error('updateConversation method not implemented');
  }

  async deleteConversation(id: string): Promise<void> {
    // SKIP, not currently used by application

    throw new Error('deleteConversation method not implemented');
  }

  // Messages
  async getMessages(conversationId: string): Promise<Message[]> {
    // Implemented getMessages method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/conversations/${conversationId}/messages`;
    // use makeRequest
    const response = await this.makeRequest<Message[]>(
      endpoint,
      {
        method: 'GET',
        // no body needed
      }
    );
    // 2. Return the array of messages
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getMessages method not implemented');
  }

  async sendMessage(request: SendMessageRequest): Promise<Message> {
    // Implemented sendMessage method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/messages`;
    // use makeRequest
    const response = await this.makeRequest<Message>(
      endpoint,
      {
        method: 'POST',
        body: JSON.stringify(request)
      }
    );
    // 2. Return the created message object
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('sendMessage method not implemented');
  }

  async markMessageAsRead(messageId: string): Promise<void> {
    // SKIP, not currently used by application

    throw new Error('markMessageAsRead method not implemented');
  }

  // Expert-specific operations
  async getExpertQueue(): Promise<ExpertQueue> {
    // Implemented getExpertQueue method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/expert/queue`;
    // use makeRequest
    const response = await this.makeRequest<ExpertQueue>(
      endpoint,
      {
        method: 'GET',
        // no body needed
      }
    );
    // 2. Return the expert queue object with waitingConversations and assignedConversations
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getExpertQueue method not implemented');
  }

  async claimConversation(conversationId: string): Promise<void> {
    // Implemented claimConversation method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/expert/conversations/${conversationId}/claim`
    // use makeRequest
    const response = await this.makeRequest<{ success: string }>(
      endpoint,
      {
        method: 'POST',
        // no body needed
      }
    );
    // 2. Return void (no response body expected)
    return;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('claimConversation method not implemented');
  }

  async unclaimConversation(conversationId: string): Promise<void> {
    // Implemented unclaimConversation method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/expert/conversations/${conversationId}/unclaim`
    // use makeRequest
    const response = await this.makeRequest<{ success: string }>(
      endpoint,
      {
        method: 'POST',
        // no body needed
      }
    );
    // 2. Return void (no response body expected)
    return;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('unclaimConversation method not implemented');
  }

  async getExpertProfile(): Promise<ExpertProfile> {
    // Implemented getExpertProfile method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/expert/profile`
    // use makeRequest
    const response = await this.makeRequest<ExpertProfile>(
      endpoint,
      {
        method: 'GET',
        // no body needed
      }
    );
    // 2. Return the expert profile object
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getExpertProfile method not implemented');
  }

  async updateExpertProfile(
    request: UpdateExpertProfileRequest
  ): Promise<ExpertProfile> {
    // Implemented updateExpertProfile method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/expert/profile`;
    // use makeRequest
    const response = await this.makeRequest<ExpertProfile>(
      endpoint,
      {
        method: 'PUT',
        body: JSON.stringify(request),
      }
    );
    // 2. Return the updated expert profile object
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('updateExpertProfile method not implemented');
  }

  async getExpertAssignmentHistory(): Promise<ExpertAssignment[]> {
    // Implemented getExpertAssignmentHistory method
    // This should:
    // 1. Make a request to the appropriate endpoint
    const endpoint = `/expert/assignments/history`
    // use makeRequest
    const response = await this.makeRequest<ExpertAssignment[]>(
      endpoint,
      {
        method: 'GET',
        // no body needed
      }
    );
    // 2. Return the array of expert assignments
    return response;
    // See API_SPECIFICATION.md for endpoint details

    // throw new Error('getExpertAssignmentHistory method not implemented');
  }
}
