export type FrontendFramework = "angular" | "react" | "vue" | "other";

export interface MicrofrontendMetadata {
  id: string;
  name: string;
  framework: FrontendFramework;
  route: string;
  description?: string;
  repositoryUrl?: string;
  liveUrl?: string;
}
