import { SYSTEM_PROMPT } from "./system";
import { USER_PROMPT_TEMPLATE } from "./user";

export enum PromptVersion {
  V1 = "v1",
  V2 = "v2"
}

export interface PromptConfig {
  system: string;
  user: string;
}

export const PROMPT_VERSIONS: Record<PromptVersion, PromptConfig> = {
  [PromptVersion.V1]: {
    system: SYSTEM_PROMPT,
    user: USER_PROMPT_TEMPLATE
  },
  [PromptVersion.V2]: {
    system: SYSTEM_PROMPT, // 未来版本可替换为新的System Prompt
    user: USER_PROMPT_TEMPLATE // 未来版本可替换为新的User Prompt模板
  }
};

// 默认使用最新版本
export const DEFAULT_PROMPT_VERSION = PromptVersion.V1;