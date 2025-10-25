import { users, leads, dealerships, type User, type InsertUser, type Lead, type InsertLead, type Dealership, type InsertDealership } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// Referenced integration: blueprint:javascript_database
export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: Partial<User>): Promise<User>;
  createDealership(dealership: Partial<Dealership>): Promise<Dealership>;
  getDealership(id: string): Promise<Dealership | undefined>;
  getDealershipByUserId(userId: string): Promise<Dealership | undefined>;
  updateDealership(id: string, data: Partial<Dealership>): Promise<Dealership>;
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!username) return undefined;
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    if (!email) return undefined;
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  async createDealership(dealershipData: Partial<Dealership>): Promise<Dealership> {
    const [dealership] = await db
      .insert(dealerships)
      .values(dealershipData)
      .returning();
    return dealership;
  }

  async getDealership(id: string): Promise<Dealership | undefined> {
    const [dealership] = await db.select().from(dealerships).where(eq(dealerships.id, id));
    return dealership || undefined;
  }

  async getDealershipByUserId(userId: string): Promise<Dealership | undefined> {
    const user = await this.getUser(userId);
    if (!user?.dealershipId) return undefined;
    return this.getDealership(user.dealershipId);
  }

  async updateDealership(id: string, data: Partial<Dealership>): Promise<Dealership> {
    const [dealership] = await db
      .update(dealerships)
      .set(data)
      .where(eq(dealerships.id, id))
      .returning();
    return dealership;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db
      .insert(leads)
      .values(insertLead)
      .returning();
    return lead;
  }

  async getLeads(): Promise<Lead[]> {
    return await db.select().from(leads).orderBy(desc(leads.createdAt));
  }

  async getLead(id: string): Promise<Lead | undefined> {
    const [lead] = await db.select().from(leads).where(eq(leads.id, id));
    return lead || undefined;
  }
}

export const storage = new DatabaseStorage();
