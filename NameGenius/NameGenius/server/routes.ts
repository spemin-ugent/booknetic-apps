import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { businessNameRequestSchema } from "@shared/schema";
import { generateBusinessNames } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/generate-names", async (req, res) => {
    try {
      const validatedData = businessNameRequestSchema.parse(req.body);
      
      const generatedNames = await generateBusinessNames(
        validatedData.businessType,
        validatedData.tone,
        validatedData.keyword
      );

      // Store the request and results
      await storage.createNameGenerationRequest({
        businessType: validatedData.businessType,
        tone: validatedData.tone,
        keyword: validatedData.keyword || null,
        generatedNames: generatedNames,
      });

      res.json({
        success: true,
        names: generatedNames,
      });
    } catch (error) {
      console.error("Error in generate-names:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
