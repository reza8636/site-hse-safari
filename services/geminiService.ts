import { GoogleGenAI } from "@google/genai";

export const generateSyllabus = async (courseTitle: string, courseType: string): Promise<string[]> => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing provided");
    return [
      "سرفصل ۱: مقدمه و تعاریف",
      "سرفصل ۲: الزامات قانونی",
      "سرفصل ۳: روش‌های اجرایی",
      "سرفصل ۴: مطالعه موردی",
      "سرفصل ۵: آزمون نهایی"
    ];
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      به عنوان یک متخصص ایمنی و بهداشت حرفه ای در صنعت پتروشیمی، برای دوره آموزشی "${courseTitle}" که از نوع "${courseType}" است،
      لطفا ۵ تا ۷ سرفصل آموزشی اصلی و کاربردی پیشنهاد بده.
      فقط سرفصل ها را به صورت یک لیست ساده متنی برگردان. از توضیحات اضافی خودداری کن.
      پاسخ باید فارسی باشد.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || '';
    // Clean up the response to get a clean array
    const lines = text.split('\n')
      .map(line => line.replace(/^[\d-.*•\s]+/, '').trim())
      .filter(line => line.length > 0);

    return lines;

  } catch (error) {
    console.error("Error generating syllabus:", error);
    return [
      "خطا در دریافت سرفصل هوشمند",
      "لطفا مجددا تلاش کنید یا به صورت دستی وارد نمایید"
    ];
  }
};
