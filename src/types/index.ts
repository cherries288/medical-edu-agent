// ============================================================
// Medical Education Intelligent Agent - Type Definitions
// ============================================================

// --- User Identity ---
export type UserIdentity = 'student' | 'teacher' | 'medical-staff' | 'general';

export interface UserProfile {
  identity: UserIdentity;
  nickname: string;
  avatarSeed: string;
}

// --- Citation / Source ---
export interface Source {
  title: string;       // e.g. "《基础护理学》第7版, 人民卫生出版社"
  section?: string;
  page?: string;
  url?: string;
  evidenceLevel?: 'A' | 'B' | 'C' | 'D';
}

// --- Risk Level ---
export type RiskLevel = 'safe' | 'caution' | 'contraindicated';

// ============================================================
// Nursing Operation Types
// ============================================================

export type NursingCategory = 'injection' | 'sterile' | 'vital-signs' | 'catheter' | 'emergency' | 'wound-care' | 'medication-admin' | 'specimen';

export interface EquipmentItem {
  id: string;
  name: string;
  quantity: number;
  specification?: string;
  isCritical: boolean;
  icon: string; // Lucide icon name
}

export interface NursingStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  voiceScript: string;
  tips: string[];
  errorRisks: string[];
  imageRef?: string;
  threeDStage?: string;
}

export interface ErrorPoint {
  id: string;
  description: string;
  correction: string;
  severity: 'critical' | 'major' | 'minor';
  relatedStepIds: string[];
}

export interface AssessmentCriterion {
  id: string;
  aspect: string;
  maxScore: number;
  description: string;
  failConditions: string[];
}

export interface Illustration {
  id: string;
  type: 'image' | 'diagram' | 'flowchart';
  url: string;
  caption: string;
}

export interface AnnotationPoint {
  id: string;
  position: [number, number, number]; // 3D coordinates
  label: string;
  description: string;
  relatedStepId: string;
}

export interface NursingOperation {
  id: string;
  title: string;
  category: NursingCategory;
  difficulty: number;           // 1-5
  estimatedTime: number;        // minutes
  description: string;
  indications: {
    content: string;
    contraindications: string[];
    sources: Source[];
  };
  equipmentChecklist: EquipmentItem[];
  procedureSteps: NursingStep[];
  commonErrors: ErrorPoint[];
  assessmentCriteria: AssessmentCriterion[];
  illustrations: Illustration[];
  threeDConfig?: {
    bodyRegion: 'arm' | 'hand' | 'chest' | 'abdomen' | 'whole';
    annotationPoints: AnnotationPoint[];
    animationSequence: string[];
  };
  sourceTextbook: string;
}

// ============================================================
// Medication Types
// ============================================================

export type DrugCategory = 'antibiotic' | 'analgesic' | 'antipyretic' | 'gastrointestinal' | 'cardiovascular' | 'respiratory' | 'antihistamine' | 'vitamin' | 'topical' | 'other';

export interface AdverseReaction {
  description: string;
  frequency: 'common' | 'uncommon' | 'rare';
  severity: 'mild' | 'moderate' | 'severe';
}

export interface DrugEntry {
  id: string;
  genericName: string;
  brandNames: string[];
  englishName: string;
  category: DrugCategory;
  atcCode?: string;
  isEssentialDrug: boolean;
  isCampusCommon: boolean;
  indications: string[];
  dosage: {
    adult: string;
    pediatric?: string;
    geriatric?: string;
  };
  contraindications: string[];
  specialPopulation: {
    pregnancy: RiskLevel;
    lactation: RiskLevel;
    hepaticImpairment: RiskLevel;
    renalImpairment: RiskLevel;
    pediatric: RiskLevel;
    geriatric: RiskLevel;
  };
  adverseReactions: AdverseReaction[];
  mechanism: string;
  evidenceLevel: 'A' | 'B' | 'C' | 'D';
  sources: Source[];
  recommendationHierarchy: 'first-line' | 'second-line' | 'third-line' | 'adjunct';
  priceEstimate?: string;
  campusAvailability?: boolean;
}

export interface DrugInteraction {
  id: string;
  drugPair: [string, string];
  riskLevel: RiskLevel;
  description: string;
  mechanism: string;
  recommendation: string;
  evidenceLevel: 'A' | 'B' | 'C' | 'D';
  sources: Source[];
}

export interface PatientFilter {
  pregnancy: boolean;
  lactation: boolean;
  hepaticImpairment: boolean;
  renalImpairment: boolean;
  isPediatric: boolean;
  isGeriatric: boolean;
  allergies: string[];
}

// ============================================================
// Public Health Types
// ============================================================

export interface PreventionMeasure {
  id: string;
  category: 'environmental' | 'behavioral' | 'vaccination' | 'screening';
  title: string;
  description: string;
  implementationGuide: string;
}

export interface InfectiousDisease {
  id: string;
  name: string;
  pathogen: string;
  category: 'A' | 'B' | 'C';   // Chinese legal classification
  transmissionRoutes: string[];
  incubationPeriod: string;
  infectiousPeriod: string;
  clinicalFeatures: string;
  preventionMeasures: PreventionMeasure[];
  campusSpecificGuidelines: string;
  reportingRequirement: string;
  seasonalPattern?: string;
  sources: Source[];
}

export interface EpidemicDataPoint {
  date: string;
  diseaseId: string;
  region: string;
  cases: number;
  suspected: number;
  recovered: number;
  severity: 'mild' | 'moderate' | 'severe';
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  type: 'single' | 'multiple' | 'scale' | 'boolean';
  options: { value: string | number; label: string; score: number }[];
  required: boolean;
}

export interface AssessmentScale {
  id: string;
  name: string;
  description: string;
  questions: AssessmentQuestion[];
  scoringRules: {
    thresholds: { min: number; max: number; level: string; color: string; label: string }[];
  };
  recommendations: Record<string, string[]>;
}

export interface AssessmentResult {
  id: string;
  scaleId: string;
  scaleName: string;
  date: string;
  answers: Record<string, string | number>;
  totalScore: number;
  riskLevel: string;
  recommendations: string[];
}

export interface EmergencyFlowchart {
  id: string;
  title: string;
  scenario: string;
  mermaidDefinition: string;
  steps: { id: string; action: string; responsible: string; contact?: string }[];
}

// ============================================================
// QA & Chat Types
// ============================================================

export type QAScenario =
  | 'nursing'
  | 'medication'
  | 'public-health'
  | 'emergency'
  | 'infectious'
  | 'health-assessment'
  | 'mental-health'
  | 'general';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  scenario?: QAScenario;
  sources?: Source[];
  followUps?: string[];
  isBookmarked?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  scenario: QAScenario | null;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface QAItem {
  id: string;
  keywords: string[];
  patterns: string[];
  scenarios: QAScenario[];
  identityContext?: Partial<Record<UserIdentity, { answer: string; followUps: string[] }>>;
  defaultAnswer: string;
  defaultFollowUps: string[];
  sources: Source[];
  disclaimerNote?: string;
  riskLevel?: RiskLevel;
}

// ============================================================
// Health Records & Trends
// ============================================================

export interface HealthMetric {
  id: string;
  name: string;
  unit: string;
  normalRange: [number, number];
  icon: string;
}

export interface HealthRecord {
  id: string;
  date: string;
  metrics: Record<string, number>;
  notes: string;
}

// ============================================================
// Bookmarks & Learning
// ============================================================

export interface Bookmark {
  id: string;
  type: 'operation' | 'drug' | 'article' | 'chat' | 'disease';
  refId: string;
  title: string;
  savedAt: string;
  category?: string;
}

export interface QuizScore {
  id: string;
  operationId: string;
  operationName: string;
  score: number;
  totalPoints: number;
  date: string;
  errors: { errorPointId: string; description: string }[];
}

export interface ErrorCollectionItem {
  operationId: string;
  operationName: string;
  errorPointId: string;
  description: string;
  correction: string;
  encounteredAt: string;
  reviewed: boolean;
}

export interface LearningProgress {
  operationId: string;
  operationName: string;
  stepsCompleted: number;
  totalSteps: number;
  quizScore: number | null;
  lastAccessed: string;
}

// ============================================================
// Health Articles
// ============================================================

export interface HealthArticle {
  id: string;
  title: string;
  category: 'medication' | 'nursing' | 'public-health' | 'lifestyle' | 'mental-health';
  tags: string[];
  content: string;          // Full markdown
  summary: string;
  sources: Source[];
  publishedDate: string;
  updatedDate: string;
  readTime: number;         // minutes
  relatedArticleIds: string[];
}

// ============================================================
// Scenario Card (Home Page)
// ============================================================

export interface ScenarioCard {
  id: QAScenario | 'user-center';
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
  badge?: string;
}
