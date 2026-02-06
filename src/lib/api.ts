// API configuration and types for the chatbot

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface QuestionRequest {
  question: string;
}

export interface AnswerResponse {
  answer: string;
  tokens_used: number;
}

export interface WikipediaRequest {
  topic: string;
}

export interface RSSRequest {
  feed_url: string;
  max_items?: number;
}

export interface APIRequest {
  api_url: string;
}

export interface SourceInfo {
  name: string;
  type: string;
  count?: number;
}

// Chat API
export async function askQuestion(question: string, language?: string): Promise<AnswerResponse> {
  const response = await fetch(`${API_BASE_URL}/api/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, language: language || 'es' }),
  });
  
  if (!response.ok) {
    throw new Error('Error obtaining response');
  }
  
  return response.json();
}

// Health check
export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return response.ok;
  } catch {
    return false;
  }
}

// Load Wikipedia
export async function loadWikipedia(topic: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/load-wikipedia`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic }),
  });
  
  if (!response.ok) {
    throw new Error('Error al cargar Wikipedia');
  }
}

// Load RSS
export async function loadRSS(feed_url: string, max_items: number = 5): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/load-rss`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ feed_url, max_items }),
  });
  
  if (!response.ok) {
    throw new Error('Error al cargar RSS');
  }
}

// Load API
export async function loadAPI(api_url: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/load-api`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ api_url }),
  });
  
  if (!response.ok) {
    throw new Error('Error al cargar API');
  }
}

// Load News
export async function loadNews(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/load-news`, {
    method: 'POST',
  });
  
  if (!response.ok) {
    throw new Error('Error al cargar noticias');
  }
}

// Get available sources
export async function getAvailableSources(): Promise<SourceInfo[]> {
  const response = await fetch(`${API_BASE_URL}/api/available-sources`);
  
  if (!response.ok) {
    throw new Error('Error al obtener fuentes');
  }
  
  return response.json();
}
