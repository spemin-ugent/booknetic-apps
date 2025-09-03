import { type User, type InsertUser, type NameGenerationRequest, type InsertNameGenerationRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createNameGenerationRequest(request: InsertNameGenerationRequest): Promise<NameGenerationRequest>;
  getNameGenerationRequest(id: string): Promise<NameGenerationRequest | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private nameGenerationRequests: Map<string, NameGenerationRequest>;

  constructor() {
    this.users = new Map();
    this.nameGenerationRequests = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createNameGenerationRequest(request: InsertNameGenerationRequest): Promise<NameGenerationRequest> {
    const id = randomUUID();
    const nameRequest: NameGenerationRequest = { 
      ...request, 
      id,
      keyword: request.keyword || null
    };
    this.nameGenerationRequests.set(id, nameRequest);
    return nameRequest;
  }

  async getNameGenerationRequest(id: string): Promise<NameGenerationRequest | undefined> {
    return this.nameGenerationRequests.get(id);
  }
}

export const storage = new MemStorage();
