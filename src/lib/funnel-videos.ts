export function heroVideoSlug(angle: string, audience: string) {
  if (audience !== "women" && audience !== "men") return null;
  if (angle === "energy") return `energy-${audience}-hero`;
  if (angle === "weight-loss") return `weightloss-${audience}-hero`;
  return null;
}

export const proofVideoSlug = "proof-quickappointment";
