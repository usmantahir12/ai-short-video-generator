const {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} = require("@google/generative-ai");

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};


    export const chatSession = model.startChat({
    generationConfig,
    history: [
      {
        role: "user",
        parts: [
          {text: "\nwrite  a script to generate 30 seconds video on topic :Interesting historical story along with AI image prompt in Realistic format for each scene and give me result in JSON format with image prompt and ContentText as field"},
        ],
      },
      {
        role: "model",
        parts: [
          {text: "```json\n{\n  \"video_script\": [\n    {\n      \"scene\": 1,\n      \"duration\": 5,\n       \"image_prompt\": \"A bustling 19th-century London street, cobblestone road wet from recent rain, horse-drawn carriages and omnibuses moving through crowds of people in period clothing, gas lamps casting a warm glow, a newspaper boy shouting headlines.\",\n       \"ContentText\": \"In 1858, London was a city teeming with life, but it faced a massive challenge. The River Thames, its lifeblood, was also a festering open sewer.\"\n    },\n     {\n      \"scene\": 2,\n      \"duration\": 5,\n       \"image_prompt\": \"Close-up of the River Thames in 1858, dark, murky water filled with sewage and visible debris, a slight yellowish hue reflecting the sickly light, a sense of stench almost visible.\",\n       \"ContentText\": \"The 'Great Stink' overwhelmed the city. The stench from the Thames was so unbearable, it permeated everything, even the Houses of Parliament.\"\n    },\n    {\n      \"scene\": 3,\n       \"duration\": 5,\n      \"image_prompt\": \"Inside the Houses of Parliament, elegant but stuffy with men holding handkerchiefs to their noses and attempting to debate legislation with discomfort on their faces, sunlight filtering through grimy windows, the atmosphere heavy and oppressive.\",\n       \"ContentText\": \"Lawmakers, unable to escape the putrid air, finally understood: something had to be done. This wasn't just unpleasant, it was a serious health crisis.\"\n    },\n    {\n      \"scene\": 4,\n        \"duration\": 7,\n      \"image_prompt\": \"A wide shot of a large-scale engineering project: construction workers in hard hats overseeing the building of massive brick tunnels deep underground along the Thames,  steam engines pumping water and concrete, a sense of progress and ingenuity.\",\n       \"ContentText\":\" Sir Joseph Bazalgette, an ingenious engineer, proposed a radical solution: a network of massive underground sewers, diverting the waste away from the city and into the Thames estuary.\"\n    },\n   {\n      \"scene\": 5,\n       \"duration\": 8,\n      \"image_prompt\": \"A clean,  flowing River Thames reflecting the sky, barges and boats peacefully sailing along its surface, a much more vibrant and clean environment with green riverbanks in the distance, a sense of triumph and renewal.\",\n      \"ContentText\":\"His grand plan, though initially ridiculed, succeeded. The 'Great Stink' was defeated, the river became cleaner, and the modern sewer system was born, saving countless lives and changing city infrastructure forever. \"\n    }\n\n  ]\n}\n```\n"},
        ],
      },
    ],
  });

 