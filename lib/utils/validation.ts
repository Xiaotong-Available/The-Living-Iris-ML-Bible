import { z } from 'zod';

export const generateRequestSchema = z.object({
  title: z.string().min(2, '标题至少2个字符').max(200, '标题最多200个字符'),
  description: z.string().optional(),
  subject_tags: z.array(z.string()).min(1, '至少选择1个学科').max(3, '最多选择3个学科'),
  // EduFlow版本选择
  dsl_version: z.enum(['v1', 'v2', 'v3']).default('v3'),
  agent_version: z.enum(['v1', 'v2', 'v3', 'v4', 'v5']).default('v5'),
  learner_profile: z.object({
    education_level: z.enum(['primary', 'middle_school', 'high_school', 'undergraduate', 'graduate']),
    major: z.string().optional(),
    difficulty: z.enum(['intro', 'core', 'challenge']),
  }),
  settings: z.object({
    node_count: z.number().int().min(2).max(10),  // 允许2-10节点
    duration_minutes: z.union([z.literal(20), z.literal(30), z.literal(45)]),
    teaching_style: z.enum(['academic', 'casual', 'case-driven']).optional()
  })
});

export const ratingRequestSchema = z.object({
  structure_score: z.number().int().min(1).max(5),
  content_score: z.number().int().min(1).max(5),
  adaptation_score: z.number().int().min(1).max(5),
  innovation_score: z.number().int().min(1).max(5),
  usability_score: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional()
});

export type GenerateRequestInput = z.infer<typeof generateRequestSchema>;
export type RatingRequestInput = z.infer<typeof ratingRequestSchema>;
