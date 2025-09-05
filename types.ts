
export interface Prompt {
  text: string;
}

export interface PromptCategory {
  name: string;
  prompts: Prompt[];
}

export interface EditedImageResult {
    newImageBase64: string | null;
    text: string | null;
}
