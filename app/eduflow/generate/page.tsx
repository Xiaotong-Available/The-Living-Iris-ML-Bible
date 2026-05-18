'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import RatingQuestionnaire from '@/components/lesson/RatingQuestionnaire';
import SubjectTagSelector from '@/components/eduflow/SubjectTagSelector';

interface NodeState {
  node_id: string;
  step_title: string;
  operator_subtype: string;
  html_status: 'pending' | 'generating' | 'ok' | 'error';
  html_content?: string;
  html_size?: number;
  section_events?: Array<{ section: string; step: number; total: number; label: string; size: number }>;
  current_section?: string;
  error?: string;
}

export default function GeneratePage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  
  const [generatedLesson, setGeneratedLesson] = useState<any>(null);
  const [dslInfo, setDslInfo] = useState<any>(null); // DSL骨架
  const [nodes, setNodes] = useState<NodeState[]>([]); // 节点状态列表
  const [generatingNodeId, setGeneratingNodeId] = useState<string | null>(null);
  const [regenNodeId, setRegenNodeId] = useState<string | null>(null); // 单独重新生成中的节点
  const rightPanelRef = useRef<HTMLDivElement>(null);

  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());
  const [nodeHtmlContent, setNodeHtmlContent] = useState<Map<string, string>>(new Map());
  const [generatingHtml, setGeneratingHtml] = useState<Set<string>>(new Set());
  const [thinkLogs, setThinkLogs] = useState<string[]>([]);
  const thinkLogEndRef = useRef<HTMLDivElement>(null);

  // 表单状态
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subjectTags, setSubjectTags] = useState<string[]>([]);
  
  // 学情建模
  const [educationLevel, setEducationLevel] = useState('undergraduate');
  const [major, setMajor] = useState('');
  const [difficulty, setDifficulty] = useState('core');
  
  // 生成设置
  const [nodeCount, setNodeCount] = useState(9);
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [teachingStyle, setTeachingStyle] = useState('academic');
  
  // EduFlow版本选择（默认使用v2 DSL + v4 IR+Compiler Agent）
  const [dslVersion, setDslVersion] = useState('v2');
  const [agentVersion, setAgentVersion] = useState('v4');
  
  // A/B Test: 版本类型选择
  const [versionType, setVersionType] = useState<'eduflow' | 'baseline'>('eduflow');

  // 获取当前用户信息
  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setCurrentUser(data.user);
        }
      })
      .catch(() => {
        // 如果获取失败，中间件会重定向到登录页
      });
  }, []);

  // 登出
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsGenerating(true);
    setProgress(0);
    setProgressMessage('正在准备生成...');
    setDslInfo(null);
    setNodes([]);
    setGeneratedLesson(null);
    setNodeHtmlContent(new Map());
    setThinkLogs([]);

    try {
      const response = await fetch('/api/lessons/generate/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          subject_tags: subjectTags,
          dsl_version: dslVersion,
          agent_version: agentVersion,
          learner_profile: {
            education_level: educationLevel,
            major: major || undefined,
            difficulty,
            bloom_level: 'apply',  // 默认：应用层级
            prior_knowledge: 3,     // 默认：中等先验知识（1-5）
            interaction: 'medium',  // 默认：中等互动
            goal: 'study'          // 默认：学习掌握
          },
          settings: {
            node_count: nodeCount,
            duration_minutes: durationMinutes,
            teaching_style: teachingStyle
          }
        })
      });

      if (!response.ok) throw new Error('请求失败');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('无法读取响应流');

      let buffer = '';
      let lessonId = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        // Split on SSE event boundaries (\n\n), not individual lines,
        // so large html_content payloads are never truncated mid-JSON.
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const event of events) {
          // An SSE event may have multiple lines; find the data: line
          const dataLine = event.split('\n').find(l => l.startsWith('data: '));
          if (!dataLine) continue;
          try {
            const data = JSON.parse(dataLine.slice(6));

            if (data.step === 'error') throw new Error(data.message);

            // DSL骨架完成
            if (data.step === 'dsl_ready') {
              const d = data.data;
              setDslInfo(d);
              // 初始化所有节点为pending
              setNodes((d.steps || []).map((s: any, idx: number) => ({
                node_id: `N${String(idx + 1).padStart(2, '0')}`,
                step_title: s.step_title,
                operator_subtype: s.operator_subtype,
                html_status: 'pending',
              })));
              setProgress(30);
              setProgressMessage(`📋 教学骨架已就绪（${d.total_steps} 个节点），开始生成内容...`);
              // 滚动到右栏
              setTimeout(() => rightPanelRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
            }
            // 思考日志
            else if (data.step === 'think_log') {
              setThinkLogs(prev => [...prev, data.data.msg]);
              setTimeout(() => thinkLogEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
            }
            // 节点开始生成
            else if (data.step === 'node_generating') {
              const { step, step_title } = data.data;
              const nodeId = `N${String(step).padStart(2, '0')}`;
              setGeneratingNodeId(nodeId);
              setNodes(prev => prev.map(n =>
                n.node_id === nodeId ? { ...n, html_status: 'generating', current_section: '⏳ 正在准备内容...' } : n
              ));
              setProgressMessage(`🔄 正在生成节点 ${step}: ${step_title}`);
            }
            // section实时进度
            else if (data.step === 'node_section_progress') {
              const sd = data.data;
              const sectionLabel = `[${sd.section_step}/${sd.section_total}] ${sd.label}${sd.size > 0 ? ' ✓' : '...'}`;
              setNodes(prev => prev.map(n =>
                n.node_id === sd.node_id ? { ...n, current_section: sectionLabel } : n
              ));
              setThinkLogs(prev => [...prev, `  ${sectionLabel}`]);
              setTimeout(() => thinkLogEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
            }
            // 节点生成失败（IR超时/解析错误等）
            else if (data.step === 'node_error') {
              const { step, step_title, error } = data.data;
              const nodeId = `N${String(step).padStart(2, '0')}`;
              setGeneratingNodeId(null);
              setNodes(prev => prev.map(n =>
                n.node_id === nodeId
                  ? { ...n, html_status: 'error', current_section: undefined, error: error || '生成失败' }
                  : n
              ));
              setProgressMessage(`⚠️ 节点 ${step} 生成失败，已跳过: ${step_title}`);
            }
            // 节点HTML完成
            else if (data.step === 'node_html_update') {
              const nd = data.data;
              setGeneratingNodeId(null);
              setNodes(prev => prev.map(n =>
                n.node_id === nd.node_id
                  ? {
                      ...n,
                      html_status: nd.html_status === 'ok' ? 'ok' : 'error',
                      html_size: nd.html_size,
                      current_section: undefined,
                    }
                  : n
              ));
              // html_content 不再通过 SSE 传输，改为从 html_url 获取
              if (nd.html_url && nd.html_status === 'ok') {
                const fetchWithRetry = async (url: string, retries = 3, delay = 2000): Promise<string> => {
                  for (let attempt = 1; attempt <= retries; attempt++) {
                    try {
                      const r = await fetch(url);
                      if (!r.ok) throw new Error(`HTTP ${r.status}`);
                      return await r.text();
                    } catch (err) {
                      if (attempt === retries) throw err;
                      console.warn(`获取节点 ${nd.node_id} HTML 失败(${attempt}/${retries})，${delay/1000}s后重试...`);
                      await new Promise(resolve => setTimeout(resolve, delay));
                    }
                  }
                  throw new Error('重试耗尽');
                };
                fetchWithRetry(nd.html_url)
                  .then(html => {
                    setNodes(prev => prev.map(n =>
                      n.node_id === nd.node_id ? { ...n, html_content: html } : n
                    ));
                    setNodeHtmlContent(prev => {
                      const m = new Map(prev);
                      m.set(nd.node_id, html);
                      return m;
                    });
                  })
                  .catch(err => {
                    console.error(`获取节点 ${nd.node_id} HTML 最终失败:`, err);
                    setNodes(prev => prev.map(n =>
                      n.node_id === nd.node_id ? { ...n, html_status: 'error', error: 'HTML加载失败' } : n
                    ));
                  });
              }
              setProgress(data.progress);
              setProgressMessage(`✅ 节点 ${nd.step}/${nd.total || '?'} 完成`);
            }
            // 全部完成
            else if (data.step === 'done') {
              lessonId = data.data.lesson_id;
              setProgress(100);
              setProgressMessage('🎉 所有节点生成完成！');
              setGeneratedLesson(data.data);
              setIsGenerating(false);
            }
            else {
              setProgress(data.progress || progress);
              setProgressMessage(data.message || progressMessage);
            }
          } catch (parseError) {
            console.warn('解析SSE数据失败:', parseError);
          }
        }
      }

    } catch (err: any) {
      setError(err.message || '生成失败，请重试');
      setIsGenerating(false);
      setProgress(0);
    }
  };

  // 重新生成单个节点
  const handleRegenNode = async (node: NodeState) => {
    if (regenNodeId) return;
    setRegenNodeId(node.node_id);
    setNodes(prev => prev.map(n =>
      n.node_id === node.node_id ? { ...n, html_status: 'generating', current_section: '重新生成中...', error: undefined } : n
    ));
    try {
      const lessonId = generatedLesson?.lesson_id || generatedLesson?.data?.lesson_id;
      const response = await fetch('/api/lessons/generate-node-html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          node: {
            ...node,
            lesson_id: lessonId,
            knowledge_point: title,
          },
          topic: title,
          learner_profile: { education_level: educationLevel, major, difficulty },
          dsl_version: dslVersion,
          agent_version: agentVersion
        })
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || '生成失败');
      }
      const result = await response.json();
      setNodes(prev => prev.map(n =>
        n.node_id === node.node_id ? { ...n, html_status: 'ok', html_content: result.html, current_section: undefined } : n
      ));
      setNodeHtmlContent(prev => {
        const m = new Map(prev);
        m.set(node.node_id, result.html);
        return m;
      });
    } catch (err: any) {
      setNodes(prev => prev.map(n =>
        n.node_id === node.node_id ? { ...n, html_status: 'error', error: err.message, current_section: undefined } : n
      ));
    } finally {
      setRegenNodeId(null);
    }
  };

  const doneCount = nodes.filter(n => n.html_status === 'ok').length;
  const errorCount = nodes.filter(n => n.html_status === 'error').length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <a href="/" className="text-gray-500 hover:text-gray-800 text-sm font-medium">🏠 主页</a>
          <span className="text-gray-300">|</span>
          <a href="/eduflow/lessons" className="text-blue-600 hover:text-blue-700 text-sm font-medium">← 教案库</a>
          <span className="text-gray-300">|</span>
          <span className="text-gray-800 font-semibold text-sm">🎯 AI教案生成器</span>
        </div>
        {currentUser && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">👤 {currentUser.nickname}</span>
            <button onClick={handleLogout} className="px-3 py-1 text-xs text-gray-600 border border-gray-300 rounded hover:bg-gray-50">退出</button>
          </div>
        )}
      </div>

      {/* Main two-column layout */}
      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 49px)' }}>

        {/* ── LEFT PANEL: Customization Form ── */}
        <div className="w-96 flex-shrink-0 bg-white border-r border-gray-200 overflow-y-auto">
          <form onSubmit={handleSubmit} className="p-5 space-y-5">
            <h2 className="text-base font-bold text-gray-800 border-b pb-3">📝 教案定制</h2>

            {/* 知识点标题 */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">知识点标题 *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：PageRank算法的迭代更新原理"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required minLength={5} maxLength={200}
              />
            </div>

            {/* 详细描述 */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">详细描述（可选）</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="补充描述..."
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 学科标签 */}
            <SubjectTagSelector selectedTags={subjectTags} onChange={setSubjectTags} maxSelection={3} />

            {/* ── 学情建模 ── */}
            <div className="border-t pt-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">学情建模</h3>

              {/* 教育阶段 */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-600 mb-1">教育阶段</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    {v:'primary',l:'小学'},
                    {v:'middle_school',l:'初中'},
                    {v:'high_school',l:'高中'},
                    {v:'undergraduate',l:'本科'},
                    {v:'graduate',l:'研究生'},
                  ].map(o => (
                    <button key={o.v} type="button" onClick={() => { setEducationLevel(o.v); setMajor(''); }}
                      className={`py-1.5 text-xs rounded-lg border-2 font-medium transition-colors ${educationLevel===o.v?'border-blue-500 bg-blue-50 text-blue-700':'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>

              {/* 专业/方向（大学及以上） */}
              {(educationLevel === 'undergraduate' || educationLevel === 'graduate') && (
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    专业背景{educationLevel === 'graduate' ? '（研究方向）' : ''}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 mb-2">
                    {[
                      {v:'计算机科学',l:'💻 计算机'},
                      {v:'数学',l:'📐 数学'},
                      {v:'统计学',l:'📊 统计'},
                      {v:'物理',l:'⚛️ 物理'},
                      {v:'生物信息学',l:'🧬 生物信息'},
                      {v:'经济学',l:'📈 经济'},
                      {v:'工程',l:'⚙️ 工程'},
                      {v:'其他',l:'🔖 其他'},
                    ].map(o => (
                      <button key={o.v} type="button" onClick={() => setMajor(o.v)}
                        className={`py-1.5 text-xs rounded-lg border-2 font-medium transition-colors text-left px-2 ${major===o.v?'border-blue-500 bg-blue-50 text-blue-700':'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                        {o.l}
                      </button>
                    ))}
                  </div>
                  {major === '其他' && (
                    <input type="text" placeholder="请输入专业..."
                      className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg"
                      onChange={(e) => setMajor(e.target.value)} />
                  )}
                </div>
              )}

              {/* 难度偏好 */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-600 mb-1">内容深度</label>
                <div className="grid grid-cols-3 gap-2">
                  {[{v:'intro',l:'入门'},{v:'core',l:'核心'},{v:'challenge',l:'进阶'}].map(o => (
                    <button key={o.v} type="button" onClick={() => setDifficulty(o.v)}
                      className={`py-1.5 text-xs rounded-lg border-2 font-medium transition-colors ${difficulty===o.v?'border-blue-500 bg-blue-50 text-blue-700':'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* 错误提示 */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700">{error}</div>
            )}

            {/* 提交按钮 */}
            <button
              type="submit"
              disabled={isGenerating || !title || subjectTags.length === 0}
              className="w-full py-3 text-sm font-bold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-md"
            >
              {isGenerating ? '🤖 生成中...' : '🚀 生成教案'}
            </button>

            {/* 完成后跳转 */}
            {generatedLesson && (
              <button type="button" onClick={() => router.push('/eduflow/lessons')}
                className="w-full py-2 text-sm font-medium rounded-lg border border-blue-500 text-blue-600 hover:bg-blue-50 transition-colors">
                📚 查看教案库
              </button>
            )}
          </form>
        </div>

        {/* ── RIGHT PANEL: Streaming Output ── */}
        <div ref={rightPanelRef} className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {/* Initial placeholder */}
          {!isGenerating && !dslInfo && nodes.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
              <div className="text-6xl mb-4">🎯</div>
              <p className="text-lg font-medium text-gray-500">填写左侧参数，点击「生成教案」</p>
              <p className="text-sm mt-2">生成过程将在这里实时显示</p>
            </div>
          )}

          {/* Progress bar (shown while generating) */}
          {(isGenerating || progress > 0) && (
            <div className="mb-5 bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 truncate pr-4">{progressMessage}</span>
                <span className="text-sm font-bold text-blue-600 flex-shrink-0">{progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }} />
              </div>
              {isGenerating && (
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{animationDelay:'0ms'}} />
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" style={{animationDelay:'150ms'}} />
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{animationDelay:'300ms'}} />
                  </span>
                  AI 正在思考...
                </div>
              )}
            </div>
          )}

          {/* Think log panel — shown while generating */}
          {(isGenerating || thinkLogs.length > 0) && (
            <div className="mb-5 bg-gray-900 rounded-xl border border-gray-700 overflow-hidden shadow-sm">
              <div className="px-4 py-2 bg-gray-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-300">🤖 AI 思考过程</span>
                {isGenerating && (
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce" style={{animationDelay:'0ms'}} />
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce" style={{animationDelay:'150ms'}} />
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce" style={{animationDelay:'300ms'}} />
                  </span>
                )}
              </div>
              <div className="p-3 max-h-48 overflow-y-auto font-mono">
                {thinkLogs.map((log, i) => (
                  <div key={i} className={`text-xs leading-5 whitespace-pre-wrap ${
                    log.startsWith('\n---') ? 'text-yellow-400 mt-2' :
                    log.startsWith('✅') ? 'text-green-400' :
                    log.startsWith('🎯') ? 'text-blue-300' :
                    log.startsWith('🔍') || log.startsWith('📐') || log.startsWith('🧠') ? 'text-purple-300' :
                    log.startsWith('  [') ? 'text-gray-400 pl-3' :
                    'text-gray-300'
                  }`}>{log.trimStart()}</div>
                ))}
                <div ref={thinkLogEndRef} />
              </div>
            </div>
          )}

          {/* DSL Skeleton info */}
          {dslInfo && (
            <div className="mb-5 bg-white rounded-xl border border-indigo-200 p-4 shadow-sm">
              <h3 className="text-sm font-bold text-indigo-700 mb-3">📋 教学骨架已就绪</h3>
              <div className="text-sm text-gray-700 font-semibold mb-1">{dslInfo.lesson_title || title}</div>
              {dslInfo.teaching_rationale && (
                <p className="text-xs text-gray-500 mb-3">{dslInfo.teaching_rationale}</p>
              )}
              <div className="flex gap-4 text-xs text-gray-500">
                <span>📦 {dslInfo.total_steps} 个节点</span>
                {doneCount > 0 && <span className="text-green-600 font-medium">✅ {doneCount} 已完成</span>}
                {errorCount > 0 && <span className="text-red-500 font-medium">❌ {errorCount} 失败</span>}
              </div>
            </div>
          )}

          {/* Node cards — streaming in one by one */}
          {nodes.length > 0 && (
            <div className="space-y-4">
              {nodes.map((node, idx) => (
                <NodeCard
                  key={node.node_id}
                  node={node}
                  index={idx}
                  onRegen={handleRegenNode}
                  regenNodeId={regenNodeId}
                />
              ))}
            </div>
          )}

          {/* Rating after done */}
          {generatedLesson && (
            <div className="mt-6">
              <RatingQuestionnaire
                lessonId={generatedLesson.lesson_id}
                versionType={versionType}
                dslVersion={dslVersion}
                agentVersion={agentVersion}
                onSubmitSuccess={() => { console.log('✅ 评分已提交'); }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── NodeCard sub-component ── */
function NodeCard({ node, index, onRegen, regenNodeId }: {
  node: NodeState;
  index: number;
  onRegen: (node: NodeState) => void;
  regenNodeId: string | null;
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const statusColor = {
    pending: 'border-gray-200 bg-white',
    generating: 'border-blue-300 bg-blue-50',
    ok: 'border-green-300 bg-white',
    error: 'border-red-300 bg-red-50',
  }[node.html_status];

  const statusBadge = {
    pending: <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">等待中</span>,
    generating: (
      <span className="text-xs text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full flex items-center gap-1">
        <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
        </svg>
        生成中
      </span>
    ),
    ok: <span className="text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-full">✅ 完成</span>,
    error: <span className="text-xs text-red-600 bg-red-100 px-2 py-0.5 rounded-full">❌ 失败</span>,
  }[node.html_status];

  return (
    <div className={`rounded-xl border-2 overflow-hidden transition-all duration-300 shadow-sm ${statusColor}`}>
      {/* Card Header */}
      <div className="px-4 py-3 flex items-center gap-3">
        <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white
          ${node.html_status === 'ok' ? 'bg-green-500' : node.html_status === 'error' ? 'bg-red-500' : node.html_status === 'generating' ? 'bg-blue-500' : 'bg-gray-300'}`}>
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-gray-800 truncate">{node.step_title}</div>
        </div>
        <div className="flex items-center gap-2">
          {statusBadge}
        </div>
      </div>

      {/* Generating: show section progress */}
      {node.html_status === 'generating' && node.current_section && (
        <div className="px-4 pb-3 text-xs text-blue-600 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
          {node.current_section}
        </div>
      )}

      {/* Section events (after ok) */}
      {node.html_status === 'ok' && node.section_events && node.section_events.length > 0 && (
        <div className="px-4 pb-3">
          <div className="flex flex-wrap gap-1.5">
            {node.section_events.map((evt, i) => (
              <span key={i} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                {evt.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Error + regen button */}
      {node.html_status === 'error' && (
        <div className="px-4 pb-3 flex items-center justify-between gap-3">
          <span className="text-xs text-red-500 truncate">{node.error || '生成失败'}</span>
          <button
            onClick={() => onRegen(node)}
            disabled={regenNodeId !== null}
            className="flex-shrink-0 px-3 py-1 text-xs bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors"
          >
            {regenNodeId === node.node_id ? '重新生成中...' : '🔄 重新生成'}
          </button>
        </div>
      )}

      {/* Loading HTML content from backend */}
      {node.html_status === 'ok' && !node.html_content && (
        <div className="px-4 py-6 text-center text-gray-400 text-sm animate-pulse">
          正在加载 HTML 预览...
        </div>
      )}

      {/* HTML Preview (iframe) */}
      {node.html_status === 'ok' && node.html_content && (
        <>
          {/* Fullscreen overlay */}
          {isFullscreen && (
            <div
              className="fixed inset-0 z-50 bg-black flex flex-col"
              onDoubleClick={() => setIsFullscreen(false)}
            >
              <div className="flex items-center justify-between px-4 py-2 bg-gray-900 flex-shrink-0">
                <span className="text-sm text-white font-medium truncate">{node.step_title}</span>
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="text-gray-400 hover:text-white text-xs px-3 py-1 border border-gray-600 rounded"
                >
                  × 退出全屏
                </button>
              </div>
              <iframe
                srcDoc={node.html_content}
                className="flex-1 w-full border-0"
                sandbox="allow-scripts allow-same-origin"
                title={`Fullscreen ${node.node_id}`}
              />
            </div>
          )}

          <div className="border-t border-gray-100">
            <div
              className="relative"
              title="双击全屏查看"
              onDoubleClick={() => setIsFullscreen(true)}
            >
              <iframe
                srcDoc={node.html_content}
                className="w-full border-0 cursor-pointer"
                style={{ minHeight: '480px' }}
                sandbox="allow-scripts allow-same-origin"
                title={`Preview ${node.node_id}`}
              />
              <div className="absolute bottom-2 right-2 bg-black/40 text-white text-xs px-2 py-0.5 rounded pointer-events-none">
                双击全屏
              </div>
            </div>
            <div className="border-t border-gray-100 px-4 py-2 flex items-center justify-between bg-gray-50">
              <button onClick={() => setIsFullscreen(true)}
                className="text-xs text-blue-500 hover:text-blue-700 font-medium">
                ⛶ 全屏查看
              </button>
              <button onClick={() => onRegen(node)} disabled={regenNodeId !== null}
                className="text-xs text-gray-400 hover:text-orange-600 disabled:text-gray-300 font-medium transition-colors">
                🔄 重新生成
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
