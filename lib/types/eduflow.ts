export enum BloomLevel {
  REMEMBER = 'remember',
  UNDERSTAND = 'understand',
  APPLY = 'apply',
  ANALYZE = 'analyze',
  EVALUATE = 'evaluate',
  CREATE = 'create'
}

export enum DifficultyLevel {
  INTRO = 'intro',
  CORE = 'core',
  CHALLENGE = 'challenge'
}

export enum InteractionLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export enum LearningGoal {
  SURVEY = 'survey',
  STUDY = 'study',
  MASTER = 'master'
}

export interface LearnerProfile {
  bloom_level: BloomLevel;
  prior_knowledge: number;
  difficulty: DifficultyLevel;
  interaction: InteractionLevel;
  goal: LearningGoal;
  special_needs?: string[];
}

export interface GenerateRequest {
  title: string;
  description?: string;
  subject_tags: string[];
  learner_profile: LearnerProfile;
  settings: {
    node_count: 2 | 3;
    duration_minutes: 20 | 30 | 45;
    teaching_style?: 'academic' | 'casual' | 'case-driven';
  };
}

export interface EduFlowNode {
  node_id: string;
  node_type: 'intro' | 'concept_explain' | 'example_walkthrough' | 'guided_practice' | 'summary';
  kp: string;
  ped: {
    knowledge_type: string;
    bloom_level: string;
    difficulty_level: string;
    duration_min: number;
    theory_tags: string[];
  };
  present: {
    presentation_mode: string;
    interaction_level: string;
    assessment_mode: string;
    visual_intent: string;
    presentation_guidance: any;
  };
  adapt: {
    prerequisite_nodes: string[];
    next_nodes: string[];
    adaptive_params: any;
  };
}

export interface EduFlowSpec {
  lesson_id: string;
  title: string;
  nodes: EduFlowNode[];
  edges: { from: string; to: string }[];
}

export interface GenerateResponse {
  lesson_id: string;
  eduflow_spec: EduFlowSpec;
  generation_metrics: {
    duration_seconds: number;
    model_used: string;
    tokens_used?: number;
  };
  created_at: string;
}

export interface LessonSummary {
  id: string;
  title: string;
  subjectTags: string[];
  creatorNickname: string;
  learnerProfile: LearnerProfile;
  nodeCount: number;
  durationMinutes: number;
  ratingAvg: number | null;
  ratingCount: number;
  viewCount: number;
  createdAt: string;
}

export interface RatingRequest {
  structure_score: number;
  content_score: number;
  adaptation_score: number;
  innovation_score: number;
  usability_score: number;
  comment?: string;
}
