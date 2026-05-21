import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentAnswer, AnalysisResult } from '../types';
import { MODEL_NAME, NEURO_COLORS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Algoritmo de Ponderación No Lineal
// Objetivo: Filtrar respuestas tibias (1,2,3) y amplificar los síntomas marcados (4,5)
const getWeightedPoints = (value: number, category: string): number => {
  // Para Neurotípico, los valores altos suman normal
  if (category === 'Neurotypical') {
    if (value === 5) return 10;
    if (value === 4) return 5;
    if (value === 3) return 2;
    return 0;
  }
  
  // Para Neurodivergencias (ADHD, Autism, AuDHD, HSP)
  // Penalizamos fuertemente la incertidumbre para evitar falsos positivos leves
  if (value === 5) return 15; // Síntoma muy fuerte = Puntuación masiva
  if (value === 4) return 5;  // Síntoma presente = Puntuación moderada
  return 0;                   // 1, 2, 3 no suman para diagnóstico patológico
};

export const analyzePatientProfile = async (
  answers: AssessmentAnswer[], 
  clinicalNotes: string
): Promise<AnalysisResult> => {

  const rawScores = {
    Neurotypical: 0,
    ADHD: 0,
    Autism: 0,
    AuDHD: 0,
    HSP: 0,
  };

  // 1. Calcular Puntuación Ponderada
  answers.forEach(a => {
    let category = '';
    if (a.questionId >= 1 && a.questionId <= 10) category = 'Neurotypical';
    else if (a.questionId >= 11 && a.questionId <= 20) category = 'ADHD';
    else if (a.questionId >= 21 && a.questionId <= 30) category = 'Autism';
    else if (a.questionId >= 31 && a.questionId <= 40) category = 'AuDHD';
    else if (a.questionId >= 41 && a.questionId <= 50) category = 'HSP';

    if (category) {
      // @ts-ignore
      rawScores[category] += getWeightedPoints(a.value, category);
    }
  });

  // 2. Lógica de Sinergia AuDHD (La corrección de "Diagnóstico Cruzado")
  // Si TDAH y Autismo son ambos altos, es muy probable que sea AuDHD, 
  // incluso si el bloque AuDHD no fue puntuado perfecto.
  const adhdIntensity = rawScores.ADHD;
  const autismIntensity = rawScores.Autism;
  
  // Umbral arbitrario de "presencia significativa" basado en el peso (aprox 3 respuestas de 5)
  if (adhdIntensity > 30 && autismIntensity > 30) {
    const synergyBonus = Math.round((adhdIntensity + autismIntensity) * 0.4);
    rawScores.AuDHD += synergyBonus;
    // Reducimos un poco los individuales para resaltar la comorbilidad
    rawScores.ADHD = Math.round(rawScores.ADHD * 0.7);
    rawScores.Autism = Math.round(rawScores.Autism * 0.7);
  }

  // 3. Lógica de Override Neurotípico (Evitar "ruido de fondo")
  // Si la suma de neurodivergencias es baja, asumir Neurotípico dominante.
  const totalNDScore = rawScores.ADHD + rawScores.Autism + rawScores.AuDHD + rawScores.HSP;
  
  // Si no hay suficientes síntomas fuertes ND, forzamos la barra Neurotípica hacia arriba
  if (totalNDScore < 45) { // Menos de 3 respuestas '5' en todo el test ND
    rawScores.Neurotypical += 150; // Boost masivo para aclarar el gráfico
  }

  // 4. Cálculo de Porcentajes Finales
  const totalPoints = Object.values(rawScores).reduce((acc, curr) => acc + curr, 0);
  
  // Evitar división por cero
  const safeTotal = totalPoints === 0 ? 1 : totalPoints;

  const compositionPercentages = {
    Neurotypical: Math.round((rawScores.Neurotypical / safeTotal) * 100),
    ADHD: Math.round((rawScores.ADHD / safeTotal) * 100),
    Autism: Math.round((rawScores.Autism / safeTotal) * 100),
    AuDHD: Math.round((rawScores.AuDHD / safeTotal) * 100),
    HSP: Math.round((rawScores.HSP / safeTotal) * 100),
  };

  // Ajuste fino para sumar 100%
  const currentSum = Object.values(compositionPercentages).reduce((acc, curr) => acc + curr, 0);
  const diff = 100 - currentSum;
  if (diff !== 0) {
    const maxKey = Object.keys(compositionPercentages).reduce((a, b) => 
      // @ts-ignore
      compositionPercentages[a] > compositionPercentages[b] ? a : b
    ) as keyof typeof compositionPercentages;
    compositionPercentages[maxKey] += diff;
  }

  const calculatedComposition = Object.entries(compositionPercentages).map(([name, value]) => ({
    name,
    value
  }));

  // Prompt actualizado para interpretar esta nueva polarización
  const prompt = `
    Actúa como SophiraHub AI, un sistema experto en diagnóstico diferencial avanzado.
    
    He aplicado un algoritmo de "Ponderación No Lineal" a las respuestas del paciente para aislar síntomas clínicos reales del ruido estadístico.

    RESULTADOS PROCESADOS (ADN Neurocognitivo):
    - Neurotípico: ${compositionPercentages.Neurotypical}%
    - TDAH: ${compositionPercentages.ADHD}%
    - Autismo: ${compositionPercentages.Autism}%
    - AuDHD (Comorbilidad): ${compositionPercentages.AuDHD}%
    - PAS (Sensibilidad): ${compositionPercentages.HSP}%

    CRITERIOS DE INTERPRETACIÓN DRÁSTICA:
    1. Si AuDHD > 25%: El paciente vive en la "Paradoja". Ignora porcentajes menores de TDAH/Autismo puros, ya que están subsumidos en el AuDHD.
    2. Si Neurotípico > 50%: El paciente es funcionalmente neurotípico. Cualquier rasgo ND menor es probablemente estrés o personalidad, no un trastorno.
    3. Si PAS > TDAH/Autismo: Es un sistema nervioso sensible pero sin la disfunción ejecutiva (TDAH) o rigidez (Autismo).
    4. Si TDAH es dominante y Autismo es < 10%: TDAH Puro.
    
    NOTAS CLÍNICAS: ${clinicalNotes || "Ninguna."}

    Genera un reporte que explique POR QUÉ un rasgo domina sobre los otros basándote en esta polarización.

    FORMATO JSON REQUERIDO:
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          composition: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, enum: ['ADHD', 'Autism', 'AuDHD', 'HSP', 'Neurotypical'] },
                value: { type: Type.NUMBER },
                description: { type: Type.STRING }
              },
              required: ['name', 'value', 'description']
            }
          },
          summary: { type: Type.STRING },
          superpowers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                relatedType: { type: Type.STRING, enum: ['ADHD', 'Autism', 'AuDHD', 'HSP', 'Neurotypical'] }
              },
              required: ['title', 'description', 'relatedType']
            }
          },
          growthPotential: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                strategy: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ['strategy', 'description']
            }
          },
          clinicalObservations: { type: Type.STRING }
        }
      }
    }
  });

  if (!response.text) {
    throw new Error("No se pudo generar el análisis.");
  }

  const data = JSON.parse(response.text);

  const processedComposition = calculatedComposition.map((item: any) => ({
    ...item,
    description: data.composition.find((c: any) => c.name === item.name)?.description || "",
    color: NEURO_COLORS[item.name as keyof typeof NEURO_COLORS] || '#ccc'
  }));

  return {
    ...data,
    composition: processedComposition
  };
};