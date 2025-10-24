
import { GoogleGenAI } from "@google/genai";
import { mockSalesData, mockInvoices, mockProducts } from './mockData';

const getFinancialInsights = async (query: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const dataContext = JSON.stringify({
      salesData: mockSalesData,
      invoices: mockInvoices,
      products: mockProducts,
    });
    
    const prompt = `
      أنت محلل مالي خبير في شركة تجارية. بناءً على بيانات JSON التالية، قم بالرد على سؤال المستخدم باللغة العربية.
      يجب أن يكون ردك واضحًا وموجزًا ومفيدًا.

      البيانات:
      ${dataContext}

      سؤال المستخدم:
      "${query}"

      تحليلك:
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "عذرًا، حدث خطأ أثناء تحليل البيانات. يرجى المحاولة مرة أخرى.";
  }
};

export default getFinancialInsights;
