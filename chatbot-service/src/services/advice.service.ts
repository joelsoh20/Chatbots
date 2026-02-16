export const getPracticalAdvice = (intentTag: string) => {
  const adviceMap: Record<string, string> = {
    anxiety: "Essayez la respiration 4-4-6 : inspirez 4 secondes, retenez 4 secondes, expirez 6 secondes.",
    stress: "Essayez de noter ce qui vous inquiète dans un carnet.",
    insomnia: "Évitez les écrans 1h avant le coucher.",
  };

  return adviceMap[intentTag] || null;
};
