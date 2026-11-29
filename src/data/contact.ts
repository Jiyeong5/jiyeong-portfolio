export interface ContactConfig {
  gmail: string | null;
  naverEmail: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  /** Place public-safe revised CV PDF in public/documents/ and set e.g. '/documents/OH_JIYEONG_CV.pdf' */
  cvPdfUrl: string | null;
}

export const CONTACT_CONFIG: ContactConfig = {
  gmail: 'ojiyeong165@gmail.com',
  naverEmail: null,
  githubUrl: null,
  linkedinUrl: null,
  cvPdfUrl: null,
};
