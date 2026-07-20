import { BusinessCategory, ReviewItem } from './types';

interface GenerateOptions {
  businessName: string;
  category: BusinessCategory;
  language: 'English' | 'Hindi' | 'Hinglish';
  keywords?: string[];
}

const TEMPLATES: Record<BusinessCategory, Record<'English' | 'Hindi' | 'Hinglish', string[]>> = {
  Clothing: {
    English: [
      "Amazing quality fabrics and stylish designer wear at {business}. The staff was extremely courteous and helped me find exactly what I needed. Highly recommended!",
      "Visited {business} today and was impressed by their huge collection of trendy and festive outfits. Great fitting and reasonable prices for premium fashion.",
      "One of the best shopping experiences at {business}. Excellent customer service, genuine pricing, and beautiful ethnic and western wear variety.",
      "If you are looking for premium quality fashion, {business} is the absolute go-to place. Loved the new collection and the polite attitude of the team."
    ],
    Hindi: [
      "{business} mein kapdo ki quality aur variety bahut hi shandar hai. Staff ka vyavhar bahut aadarsh aur madadgar hai. Zaroor visit karein!",
      "Parivar ke sath shopping ke liye {business} sabse best jagah hai. Collection ekdam naya hai aur daam bhi uchit hain.",
      "{business} se kharidari karke bahut accha laga. Fitting ekdam perfect aur designer variety kaafi pasand aayi."
    ],
    Hinglish: [
      "{business} ka collection superb hai aur staff bahut cooperative hai. Quality ke hisaab se prices bhi kaafi reasonable hain. Must visit for fashion lovers!",
      "Bahut hi amazing shopping experience tha {business} pe. Fabric quality top class hai aur latest ethnic designs milte hain here.",
      "Totally loved the designer wear at {business}! Staff ne bahut ache se guide kiya aur stitching/fitting ekdam perfect di."
    ]
  },
  'Food & Restaurant': {
    English: [
      "The food at {business} is mouth-watering with authentic flavors and fresh ingredients. The ambiance is wonderful and service is lightning fast!",
      "Had a fantastic dining experience at {business}. The staff was welcoming, the hygiene standards are top-notch, and every dish cooked to perfection.",
      "Highly recommend {business} for family gatherings and celebrations. Great hospitality, generous portions, and truly memorable taste."
    ],
    Hindi: [
      "{business} ka khana bahut hi swadisht aur taaza hota hai. Ambiance bahut shant hai aur service bahut fast hai.",
      "Parivar ke sath khana khane ke liye {business} ek behtareen restaurant hai. Staff ka vyavhar bahut hi accha laga."
    ],
    Hinglish: [
      "{business} ka food aur ambiance dono ultimate hain! Service bahut fast hai aur staff super friendly hai. Truly worth visiting!",
      "Amazing taste aur great vibe at {business}. Starters aur main course dono hi bahut delicious thay. Must try!"
    ]
  },
  Salon: {
    English: [
      "Had an amazing grooming session at {business}. Extremely hygienic environment, skilled professionals, and super relaxing experience.",
      "Best bridal and party styling service at {business}! The stylists understand your preferences clearly and use premium products.",
      "Super clean salon with courteous experts. Loved the hair care treatment at {business}, definitely making this my regular spot."
    ],
    Hindi: [
      "{business} mein service bahut hi shandar mili. Salon bahut saaf-suthra hai aur stylists kaafi experienced hain.",
      "Hair aur skincare ke liye {business} sabse bharosemand jagah hai. Staff ne bahut acche se treat kiya."
    ],
    Hinglish: [
      "{business} mein hair spa aur facial session superb tha. Staff bahut skilled hai aur environment super hygienic hai.",
      "Best styling experience at {business}! Experts ne bahut achhi advice di aur look ekdam transform kar diya."
    ]
  },
  Fitness: {
    English: [
      "{business} has world-class fitness equipment and energetic vibes. Certified trainers are always on floor to guide you safely.",
      "Spacious workout environment with well-maintained equipment at {business}. Best gym in town for transformations!",
      "Highly motivated vibe at {business}. Clean locker rooms, friendly staff, and top-tier workout guidance."
    ],
    Hindi: [
      "{business} mein workout karne ka experience bahut accha hai. Trainers bahut madadgar hain aur machines modern hain.",
      "Sehat aur fitness ke liye {business} sabse accha gym hai. Saaf-suthra aur energetic atmosphere hai."
    ],
    Hinglish: [
      "{business} ka gym equipment aur training guidance top level hai. Atmosphere super motivating hai for daily workouts.",
      "Amazing trainers aur clean facilities at {business}. Best fitness studio experience in the area!"
    ]
  },
  Hotel: {
    English: [
      "Stayed at {business} recently and had a luxurious, comfortable experience. Rooms were spotless and room service prompt.",
      "Wonderful hospitality at {business}. Prime location, peaceful atmosphere, and polite staff members.",
      "Highly recommended hotel stay at {business}. Clean bathrooms, comfortable beds, and delicious complimentary breakfast."
    ],
    Hindi: [
      "{business} mein rukne ka anubhav bahut suhad raha. Kamre bahut saaf aur staff bahut sahyogi hai.",
      "Parivar ke sath stay ke liye {business} ek shandar hotel hai. Service aur suvidhayein dono badhiya hain."
    ],
    Hinglish: [
      "{business} mein stay bahut comfortable aur relaxing tha. Rooms super clean thay aur hospitality great thi.",
      "Great location aur prompt service at {business}. Highly recommended for family stays and business trips!"
    ]
  },
  Retail: {
    English: [
      "Great variety of products and competitive prices at {business}. Billing is quick and staff is well-mannered.",
      "One-stop shopping destination! {business} maintains excellent quality control and fantastic customer assistance."
    ],
    Hindi: [
      "{business} mein saman ki quality aur variety dono acche hain. Rate bhi market se kifayati hain."
    ],
    Hinglish: [
      "{business} pe sabhi products ki quality great hai aur rates reasonable hain. Quick service and helpful team!"
    ]
  },
  Wholesale: {
    English: [
      "Reliable wholesale partner! {business} offers genuine bulk pricing, prompt delivery, and transparent dealings.",
      "We regularly source from {business}. High-grade quality inventory and extremely professional business management."
    ],
    Hindi: [
      "{business} se thok ka saman lena bahut aasan aur faydemand hai. Quality aur delivery dono samay par hoti hai."
    ],
    Hinglish: [
      "Best bulk pricing aur trusted quality at {business}. Delivery time pe milti hai aur team bahut professional hai."
    ]
  },
  Medical: {
    English: [
      "Extremely caring and professional healthcare team at {business}. Hygiene is pristine and diagnosis is thorough.",
      "Very patient and empathetic staff at {business}. Highly trusted clinic with state-of-the-art facilities."
    ],
    Hindi: [
      "{business} mein doctors aur clinic staff ka vyavhar bahut samvedansheel hai. Safai ka poora dhyan rakha jata hai."
    ],
    Hinglish: [
      "{business} pe diagnosis aur consultation bahut professional raha. Clinic super clean hai aur doctors cooperative hain."
    ]
  },
  Education: {
    English: [
      "Exceptional faculty and structured curriculum at {business}. Teachers pay individual attention to student progress.",
      "Highly inspiring learning environment at {business}. Best coaching institute for academic excellence!"
    ],
    Hindi: [
      "{business} ke shikshak bahut mehanti aur anubhavshali hain. Bacho ki padhai par poora dhyan diya jata hai."
    ],
    Hinglish: [
      "{business} ki teaching methodology superb hai. Faculty members concepts ko bahut smoothly explain karte hain."
    ]
  },
  Other: {
    English: [
      "Delighted with the professionalism and service quality at {business}. Timely delivery and courteous behavior.",
      "Five-star experience at {business}. Truly customer-centric approach and high reliability."
    ],
    Hindi: [
      "{business} se sewa lekar kaafi santushti mili. Kaam samay par aur acchi quality ke sath kiya gaya."
    ],
    Hinglish: [
      "{business} ki service aur professionalism top notch hai. Very smooth experience and friendly staff!"
    ]
  }
};

export async function generateAIReviewSuggestion(options: GenerateOptions): Promise<string> {
  const { businessName, category, language } = options;

  // Check if OpenAI API key is present in environment
  const apiKey = process.env.OPENAI_API_KEY;
  if (apiKey) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `You are an AI assistant that writes natural, genuine, and SEO-friendly 5-star customer reviews for local businesses. Keep it concise (2-3 sentences), warm, and realistic. Never sound robotic. Language required: ${language}. Category: ${category}. Business name: ${businessName}.`
            },
            {
              role: 'user',
              content: `Generate a unique 5-star review for ${businessName} highlighting great quality, friendly staff, and value.`
            }
          ],
          temperature: 0.8
        })
      });
      if (response.ok) {
        const data = await response.json();
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) return text;
      }
    } catch (e) {
      console.warn('OpenAI API call failed, falling back to local AI template engine.', e);
    }
  }

  // Intelligent fallback generator using category and language templates
  const categoryTemplates = TEMPLATES[category] || TEMPLATES.Other;
  const langTemplates = categoryTemplates[language] || categoryTemplates.English;
  const randomIndex = Math.floor(Math.random() * langTemplates.length);
  const selected = langTemplates[randomIndex];

  return selected.replace(/\{business\}/g, businessName);
}

export function translateOrAdaptLanguage(text: string, targetLang: 'English' | 'Hindi' | 'Hinglish', businessName: string, category: BusinessCategory): string {
  // Use intelligent category mapping if offline
  const categoryTemplates = TEMPLATES[category] || TEMPLATES.Other;
  const langTemplates = categoryTemplates[targetLang] || categoryTemplates.English;
  const randomIndex = Math.floor(Math.random() * langTemplates.length);
  return langTemplates[randomIndex].replace(/\{business\}/g, businessName);
}

export function batchGenerateReviewItems(businessId: string, businessName: string, category: BusinessCategory, count: number = 5): ReviewItem[] {
  const generated: ReviewItem[] = [];
  const langs: ('English' | 'Hindi' | 'Hinglish')[] = ['English', 'English', 'Hinglish', 'Hindi', 'English'];

  for (let i = 0; i < count; i++) {
    const lang = langs[i % langs.length];
    const categoryTemplates = TEMPLATES[category] || TEMPLATES.Other;
    const langTemplates = categoryTemplates[lang] || categoryTemplates.English;
    const text = langTemplates[i % langTemplates.length].replace(/\{business\}/g, businessName);

    generated.push({
      review_id: `ai_${Date.now()}_${i}`,
      business_id: businessId,
      category: category,
      review_text: text,
      status: 'available',
      used_count: 0,
      language: lang
    });
  }

  return generated;
}
