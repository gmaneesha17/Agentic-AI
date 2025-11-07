import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// College types
export type CollegeTier = 'IIT' | 'NIT' | 'IIIT' | 'State' | 'Private';
export type CourseType = 'Engineering' | 'Medical' | 'Management' | 'Science' | 'Arts';
export type EntranceExam = 'JEE Main' | 'JEE Advanced' | 'NEET' | 'SAT' | 'EAMCET' | 'COMEDK' | 'BITSAT';
export type FitLevel = 'Safe' | 'Moderate' | 'Reach';

export interface College {
  id: string;
  name: string;
  tier: CollegeTier;
  state: string;
  city: string;
  courses: CourseType[];
  entranceExams: EntranceExam[];
  cutoffScore: number;
  minPercentage: number;
  feesPerYear: number;
  ranking: number;
  placementRate: number;
  averagePackage: number;
  facilities: string[];
  accreditation: string[];
  established: number;
}

export interface StudentProfile {
  academicDetails: {
    percentage: number;
    jeeScore?: number;
    neetScore?: number;
    satScore?: number;
    eamcetRank?: number;
  };
  preferences: {
    states: string[];
    courseTypes: CourseType[];
    maxBudget: number;
  };
  extracurriculars: string[];
}

export interface CollegeRecommendation extends College {
  fitLevel: FitLevel;
  fitScore: number;
  eligibilityStatus: boolean;
}
