import OpenAI from "openai";
import { QRDao } from "../qr/qr.dao";
import { buildReviewPrompt } from "../../shared/utils/prompt.util";
import { env } from "../../shared/utils/env";
import { AppError } from "../../shared/utils/AppError";
import { IReviewGenerateResponse } from "./IReview";

const qrDao = new QRDao();

const openai = new OpenAI({
  apiKey: env.AI_API_KEY,
});

export class ReviewService {
  async generate(qrSlug: string, rating: number, ipAddress: string): Promise<IReviewGenerateResponse> {
    // 1. Find QRCode
    const qr = await qrDao.findBySlug(qrSlug);
    if (!qr || !qr.business) {
      throw new AppError("QR code not found", 404);
    }

    const business = qr.business;

    // 2. Build AI prompt
    const prompt = buildReviewPrompt({
      businessName: business.name,
      category: business.category,
      city: business.city,
      specialties: business.specialties || "",
      rating,
      aiLanguage: business.aiLanguage,
      aiTone: business.aiTone,
    });

    // 3. Generate review text
    let reviewText: string;
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant that generates authentic-sounding Google reviews." },
          { role: "user", content: prompt },
        ],
        max_tokens: 150,
        temperature: 0.8,
      });

      reviewText = completion.choices[0]?.message?.content?.trim() || "Great experience!";
    } catch (err) {
      console.error("AI generation error:", err);
      throw new AppError("Failed to generate review. Please try again.", 500);
    }

    // 4. Store QRScan record
    await qrDao.createScan({
      qrId: qr.id,
      rating,
      reviewGenerated: true,
      ipAddress,
    });

    // 5. Return generated review
    return {
      review: reviewText,
      businessName: business.name,
      rating,
      googleReviewUrl: business.googleReviewUrl,
    };
  }
}
