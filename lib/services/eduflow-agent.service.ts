export interface GenerateLessonInput {
  title: string;
  description?: string;
  learnerProfile: any;
  nodeCount: number;
  durationMinutes: number;
  dslVersion?: string;  // DSL版本：v1/v2/v3
  agentVersion?: string; // Agent版本：v1/v2/v3/v4/v5
}

export interface GenerateLessonResult {
  success: boolean;
  eduflow_spec?: any;
  generation_metrics?: {
    model_used?: string;
    tokens_used?: number;
    duration_seconds?: number;
  };
  error?: string;
}

export class EduFlowAgentService {
  private serviceUrl: string;

  constructor() {
    this.serviceUrl = process.env.EDUFLOW_SERVICE_URL || 'http://localhost:8000';
  }

  async generateLesson(input: GenerateLessonInput): Promise<GenerateLessonResult> {
    const startTime = Date.now();
    
    try {
      const planRequest = {
        lesson_id: `L-${Date.now()}`,
        lesson_title: input.title,
        lesson_outline: input.description || `${input.title}的教学设计`,
        knowledge_points: [input.title],
        target_students: this.buildTargetStudents(input.learnerProfile),
        time_budget_min: input.durationMinutes,
        node_count: input.nodeCount,
        learning_context: this.buildLearningContext(input.learnerProfile)
      };

      console.log('🚀 Calling EduFlow API:', this.serviceUrl);
      console.log(`📦 Using DSL: ${input.dslVersion || 'v2'}, Agent: ${input.agentVersion || 'v4'}`);
      console.log('📝 Request:', JSON.stringify(planRequest, null, 2));

      const response = await fetch(`${this.serviceUrl}/plan_lesson`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-DSL-Version': input.dslVersion || 'v2',
          'X-Agent-Version': input.agentVersion || 'v4'
        },
        body: JSON.stringify(planRequest),
        signal: AbortSignal.timeout(600000) // 10分钟超时，给GLM-4充足的生成时间
      });

      console.log('📡 Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ EduFlow API error:', response.status, errorText);
        return this.generateFallbackLesson(input);
      }

      const result = await response.json();
      console.log('✅ EduFlow API success, nodes:', result.nodes?.length);
      
      const duration = Math.floor((Date.now() - startTime) / 1000);

      return {
        success: true,
        eduflow_spec: {
          lesson_id: result.lesson_id,
          lesson_title: result.lesson_title,
          nodes: result.nodes || []
        },
        generation_metrics: {
          model_used: 'glm-4',
          tokens_used: result.tokens_used || 0,
          duration_seconds: duration
        }
      };
    } catch (error: any) {
      console.error('💥 EduFlow API exception:', error.message);
      console.error('Stack:', error.stack);
      return this.generateFallbackLesson(input);
    }
  }

  private buildTargetStudents(profile: any): string {
    return `学习者画像: ${profile.bloom_level}水平, 前置知识${profile.prior_knowledge}%, 难度${profile.difficulty}`;
  }

  private buildLearningContext(profile: any): any {
    // 将前端学情参数转换为后端LearningContext结构
    const context: any = {
      // 基础学情指标
      average_score: profile.prior_knowledge || 50, // 用prior_knowledge作为平均分
      participation_rate: 0.8, // 默认参与率
      
      // 根据前端参数推断薄弱点
      weak_points: [],
      improvement_areas: [],
      common_misconceptions: [],
      
      // AI洞察：整合前端所有学情参数
      ai_insights: this.buildAIInsights(profile)
    };

    // 根据prior_knowledge推断薄弱点
    if (profile.prior_knowledge < 40) {
      context.weak_points.push('基础概念理解');
      context.improvement_areas.push('需要加强基础知识讲解');
    } else if (profile.prior_knowledge < 60) {
      context.improvement_areas.push('需要巩固核心概念');
    }

    // 根据difficulty推断学习需求
    if (profile.difficulty === 'intro') {
      context.improvement_areas.push('需要更多示例和引导');
    } else if (profile.difficulty === 'challenge') {
      context.improvement_areas.push('可以增加深度和扩展内容');
    }

    // 处理special_needs
    if (profile.special_needs && profile.special_needs.length > 0) {
      context.common_misconceptions = profile.special_needs;
    }

    return context;
  }

  private buildAIInsights(profile: any): string {
    const insights = [
      `目标认知层次: ${profile.bloom_level}`,
      `前置知识掌握度: ${profile.prior_knowledge}%`,
      `难度级别: ${profile.difficulty}`,
      `期望交互程度: ${profile.interaction}`,
      `学习目标: ${profile.goal}`
    ];

    if (profile.special_needs && profile.special_needs.length > 0) {
      insights.push(`特殊需求: ${profile.special_needs.join(', ')}`);
    }

    return insights.join(' | ');
  }

  private generateFallbackLesson(input: GenerateLessonInput): GenerateLessonResult {
    const nodes: any[] = [];
    const nodeCount = input.nodeCount;
    const lessonId = `L-${Date.now()}`;

    nodes.push({
      node_id: 'N01',
      lesson_id: lessonId,
      title: `导入：${input.title}`,
      node_type: 'intro',
      knowledge_point: '[KP01] 核心概念',
      knowledge_type: 'concept',
      learning_goal: `理解${input.title}的基本概念`,
      bloom_level: 'remember',
      duration_min: 5,
      difficulty_level: input.learnerProfile.difficulty || 'core',
      presentation_mode: 'definition_plus_diagram',
      interaction_level: 'low',
      assessment_mode: 'none',
      visual_intent: `使用图表和定义卡片介绍${input.title}的核心概念`,
      agent_hooks: {
        html_agent: true,
        markdown_agent: true
      }
    });

    for (let i = 2; i < nodeCount; i++) {
      nodes.push({
        node_id: `N${String(i).padStart(2, '0')}`,
        lesson_id: lessonId,
        title: `概念${i - 1}：关键要素`,
        node_type: 'concept_explain',
        knowledge_point: `[KP0${i}] 关键概念${i - 1}`,
        knowledge_type: 'concept',
        learning_goal: `掌握${input.title}的关键要素${i - 1}`,
        bloom_level: 'understand',
        duration_min: Math.floor(input.durationMinutes / nodeCount),
        difficulty_level: input.learnerProfile.difficulty || 'core',
        presentation_mode: 'concept_map',
        interaction_level: 'medium',
        assessment_mode: 'inline_check',
        visual_intent: `通过概念图和示例说明关键要素${i - 1}`,
        agent_hooks: {
          html_agent: true,
          markdown_agent: true
        }
      });
    }

    nodes.push({
      node_id: `N${String(nodeCount).padStart(2, '0')}`,
      lesson_id: lessonId,
      title: `总结：要点回顾`,
      node_type: 'summary',
      knowledge_point: '[KP99] 综合应用',
      knowledge_type: 'application',
      learning_goal: `综合应用${input.title}的核心知识`,
      bloom_level: 'evaluate',
      duration_min: 5,
      difficulty_level: input.learnerProfile.difficulty || 'core',
      presentation_mode: 'layered_explanation',
      interaction_level: 'high',
      assessment_mode: 'open_reflection',
      visual_intent: '通过思维导图和反思问题总结要点',
      agent_hooks: {
        html_agent: true,
        markdown_agent: true
      }
    });

    return {
      success: true,
      eduflow_spec: {
        lesson_id: `L-${Date.now()}`,
        lesson_title: input.title,
        nodes
      },
      generation_metrics: {
        model_used: 'fallback',
        tokens_used: 0,
        duration_seconds: 1
      }
    };
  }
}
