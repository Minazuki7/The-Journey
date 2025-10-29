import { readContentJson, writeContentJson, validateToken } from "@/utils/setter";

export async function getBio() {
  return readContentJson<any>("bio.json");
}

export async function getProjects() {
  return readContentJson<any[]>("projects.json");
}

export async function getSettings() {
  return readContentJson<any>("settings.json");
}

export async function updateContent(file: string, data: unknown, token: string) {
  if (!validateToken(`Bearer ${token}`)) throw new Error("unauthorized");
  await writeContentJson(file, data);
  return { ok: true };
}


