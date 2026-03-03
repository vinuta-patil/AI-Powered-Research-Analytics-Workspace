export const APP_NAME = "Financial Research Workspace";

export const SUPPORTED_FILE_TYPES = [".pdf", ".txt", ".doc", ".docx"];
export const MAX_FILE_SIZE_MB = 50;
export const MAX_FILES_PER_UPLOAD = 50;

export const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";
export const KIMI_K2_MODEL_ID = "moonshotai/kimi-k2";

export const SEC_EDGAR_BASE_URL = "https://efts.sec.gov/LATEST/search-index";
export const SEC_FULL_TEXT_SEARCH_URL = "https://efts.sec.gov/LATEST/search-index?q=";

export const DOCUMENT_PROCESSING_STATES = [
  "queued",
  "parsing",
  "analyzing",
  "done",
] as const;
