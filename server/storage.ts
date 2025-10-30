import { users, leads, dealerships, vehicles, type User, type InsertUser, type Lead, type InsertLead, type Dealership, type InsertDealership, type Vehicle, type InsertVehicle } from "@shared/schema";
import { db } from "./db";
import { eq, desc, count } from "drizzle-orm";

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
  createVehicle(dealershipId: string, vehicle: InsertVehicle): Promise<Vehicle>;
  getVehiclesByDealership(dealershipId: string): Promise<Vehicle[]>;
  getVehicleCount(dealershipId: string): Promise<number>;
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

  async createVehicle(dealershipId: string, vehicleData: InsertVehicle): Promise<Vehicle> {
    const [vehicle] = await db
      .insert(vehicles)
      .values({ ...vehicleData, dealershipId })
      .returning();
    return vehicle;
  }

  async getVehiclesByDealership(dealershipId: string): Promise<Vehicle[]> {
    return await db.select().from(vehicles).where(eq(vehicles.dealershipId, dealershipId)).orderBy(desc(vehicles.createdAt));
  }

  async getVehicleCount(dealershipId: string): Promise<number> {
    const result = await db
      .select({ count: count() })
      .from(vehicles)
      .where(eq(vehicles.dealershipId, dealershipId));
    return result[0]?.count || 0;
  }
}

export const storage = new DatabaseStorage();
