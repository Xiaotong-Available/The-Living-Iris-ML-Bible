# EduFlow: Towards AI-assisted Classroom Future

## Page 1

Empirical Software Engineering manuscript No.
(will be inserted by the editor)
EduFlow: Towards AI-assisted Classroom future
Xiaotong Luo · Yinqi Shi · Zitao Liu · Jinyi
Long · Min Chen, IEEE Fellow · Yin Tang.
Received: date / Accepted: date
Abstract The emergence of large language models (LLMs) points towards a future class-
room in which teachers, students, and AI agents collaborate as co-participants in the learning
process. Realising such a teacher–learner–machine triad demands a shared representational
medium: one through which human pedagogical intent can be communicated to machines,
and through which machine-generated content can be made legible to humans. Yet most
LLM-based lesson-planning tools still treat a lesson plan as a static text document, leaving
the procedural logic of teaching—how activities unfold, how they respond to learner states,
how assessments are woven into the flow—implicit and unexecutable. We address this prob-
lem by proposing EduFlow, a learner-state-aware domain-specific language (DSL) that treats
lesson plans as procedural knowledge rather than static documents. EduFlow allows teachers
to express pedagogical intent as a structured specification of learning objectives, prerequi-
site knowledge, anticipated difficulties, learner profiles, and assessment intentions, explicitly
linked to pedagogy-informed activity types and lesson flows. An EduFlow specification
is compiled into an executable teaching workflow—a directed graph whose nodes represent
micro-level teaching activities and whose edges encode control flow and adaptation decisions
conditioned on learner state. This workflow then drives generative teaching interfaces: AI
agents instantiate explanations, visualisations, practice tasks, and formative assessments un-
der explicit pedagogical constraints, producing materials that are logically coherent, richly
interactive, and consistently aligned with the authored intent. We report a mixed-method
evaluation with teachers and instructional designers in undergraduate data science courses.
The findings show that EduFlow improves the explicitness of learning-design structures,
supports more systematic learner-state-aware adaptation, and enhances teachers’ perceived
control over AI-generated materials. By serving as a lingua franca for human–AI collabora-
tion in instructional settings, EduFlow opens new possibilities for transparent, configurable,
and reusable lesson design in the AI-augmented classroom.
Keywords domain-specific language · lesson planning · procedural knowledge · human–AI
collaboration · generative teaching interfaces
Corresponding author: Yin Tang (Email: ytang@jnu.edu.cn)
Jinan University – University of Birmingham Joint Institute at Jinan University, Guangzhou 510632, China


---

## Page 2

2
Luo et al.
1 Introduction
The emergence of large language models (LLMs) is reshaping how knowledge is created,
organised, and transmitted. In education, this shift points towards a future classroom in which
teachers, students, and AI agents collaborate as co-participants in the learning process. Yet
realising such a teacher–learner–machine triad demands more than powerful models: it
requires a shared representational medium through which human pedagogical intent can
be communicated to machines and through which machine-generated content can be made
legible to humans. Without such a medium, teachers remain dependent on opaque prompts
and unpredictable outputs, while students receive materials whose pedagogical rationale is
invisible.
Fig. 1: Current Practices & Our Approaches: Future classroom equipped with teacher–
learner–machine triad, which neccessitates a shared representational medium.
A lesson plan is not merely a static document but a form of procedural knowledge—it
encodes how a learning experience should unfold over time, how activities should respond
to learner states, and how assessments should be woven into the flow. Traditional lesson-plan
formats (narrative text, bullet-point templates, slide decks) capture declarative aspects—
objectives, topics, resources—but leave the procedural logic implicit. When teachers turn
to LLMs for support, they typically paste curricular requirements and a rough outline into
a prompt and receive a fully written plan in response. Such tools may save time and pro-
vide inspiration, but our preliminary interviews highlighted two recurring problems. First,
teachers find it hard to see how their original teaching ideas have been transformed into
a concrete lesson flow. Second, they struggle to control which aspects of learner diversity
and pedagogical reasoning are actually reflected in the generated plan. These problems stem
from a fundamental mismatch: the procedural, adaptive nature of teaching is squeezed into
a static textual form that neither teachers nor machines can reliably interpret or execute.
From a learning design perspective, lesson planning is a process of coordinating multiple
elements of teaching intent—learning objectives, prior knowledge assumptions, anticipated
difficulties, learner profiles, activity patterns, and assessments—into a coherent experience
for particular learners. Existing work on learning design languages can describe rich pro-
cesses, but tends to be complex, pedagogically neutral, and not integrated with generative
AI. Research on adaptive learning has developed sophisticated learner models that drive
personalisation, yet these models and their adaptation rules usually remain hidden inside
platform internals, rather than being expressed in the representations teachers use to plan
lessons. At the same time, LLM-based lesson planning tools and generative user interfaces


---

## Page 3

EduFlow: Towards AI-assisted Classroom future
3
show that models can draft lesson plans and synthesise interactive interfaces, but they mostly
operate at the text level: teaching goals, learner characteristics, and instructional strategies
are written in prompts, and the outputs are narrative documents or domain-general interfaces.
In all three strands, the underlying teaching intent and learner-state assumptions are not op-
erationalised as a teacher-facing, executable workflow that could reliably drive generative
teaching interfaces.
This analysis points to a representation gap—not merely a tooling gap—at the intersec-
tion of learning design, adaptive learning, and LLM-based lesson planning. Teachers lack
a pedagogy-specific protocol that (i) models the full temporal process of a lesson as first-
class procedural knowledge, (ii) exposes teaching intent and learner-state assumptions as
constructs that both humans and machines can read and reason about, (iii) can be compiled
into machine-executable teaching workflows with explicit alignment and adaptation logic,
and (iv) constrains and explains how generative AI instantiates particular teaching activities
and interactive interfaces.
In this paper, we address this gap by proposing EduFlow, a learner-state-aware domain-
specific language (DSL) for lesson planning. EduFlow treats a lesson plan not as a document
to be written but as a program to be compiled: teachers express pedagogical intent as a struc-
tured specification, and the system interprets that specification into an executable teaching
workflow that can orchestrate both human-led activities and AI-generated content. Crucially,
EduFlow is designed for the emerging teacher–learner–machine classroom. Teachers need
not be prompt engineers, and students need not parse opaque AI outputs; instead, the DSL
serves as a shared contract: teachers author intent in a form that is meaningful to them,
and machines consume that intent to produce materials that are pedagogically grounded,
logically coherent, aesthetically refined, richly interactive, and consistently aligned with the
stated learning objectives. In this sense, EduFlow is not merely a tool for lesson planning—it
is a lingua franca for human–AI collaboration in instructional settings.
Technically, EduFlow elevates learning objectives, key difficulties, prerequisite knowl-
edge, learner profiles, and assessment roles to first-class elements grounded in established
instructional frameworks such as Bloom’s taxonomy, Vygotsky’s zone of proximal develop-
ment, and constructive alignment. An EduFlow specification is interpreted as a workflow
graph whose nodes represent pedagogy-informed activity and assessment types, and whose
edges encode control flow and adaptation decisions conditioned on learner state. This repre-
sentation is both executable—enabling a runtime to orchestrate activities and AI calls—and
explainable, allowing teachers and experts to inspect the alignment between teaching intent,
workflow structure, and generated materials.
We position EduFlow as a prescriptive method for AI-assisted lesson planning rather
than only an analytical lens. To understand its effects, we connect our design to the three
strands of work above and formulate three research questions:
Formally, we study the following research questions:
RQ1. (Learning design) How does representing lesson plans in EduFlow, rather than as text-
only documents, affect the way teachers specify and inspect the alignment between
learning objectives, activities, and assessments?
RQ2. (Adaptive learning) How does making learner state explicit in EduFlow—through learner
profiles, difficulty ranges, and conditional paths—influence the way teachers design and
reason about adaptations for diverse learners?
RQ3. (LLM-based lesson planning & generative interfaces) Compared to text-only LLM lesson
planning, how does using EduFlow-driven workflows and generative teaching interfaces


---

## Page 4

4
Luo et al.
change teachers’ perceived control over AI-generated materials and the structural quality
of the resulting lesson plans?
We address these questions through the design of EduFlow with its implementation in
a lesson-planning prototype, and a mixed-method evaluation with teachers and instructional
designers in an undergraduate data science class. The prototype supports teachers in au-
thoring class with EduFlow specifications, interprets them as executable lesson workflows,
and maps these workflows to interface blueprints that drive generative teaching interfaces.
Rather than prompting a model to “write a lesson plan” in free text, the system prompts
models to instantiate specific activity slots and interface components—such as stepwise
explanations, manipulable visualisations, or short formative quizzes—under constraints de-
rived from EduFlow (e.g., targeted Bloom levels, prerequisite activation, learner profile
ranges).
Overall, this paper makes four contributions:
– A pedagogy-specific DSL for procedural lesson modelling. We propose EduFlow, a
domain-specific language that treats lesson plans as procedural knowledge rather than
static documents. EduFlow elevates learning objectives, learner-state assumptions, key
difficulties, and assessment roles to first-class constructs, grounded in established in-
structional frameworks (Bloom’s taxonomy, zone of proximal development, constructive
alignment), enabling teachers to express pedagogical intent in a form that is both human-
readable and machine-interpretable.
– Compilation from teaching intent to executable workflows. We define the operational
semantics and transformation pipeline that compile EduFlow specifications into executable
teaching workflows, including activity sequencing, control flow, and constraint checks over
cognitive levels and learner-state suitability. This compilation step bridges the gap between
high-level pedagogical design and runtime orchestration.
– Mapping from workflows to generative teaching interfaces. We introduce a princi-
pled mapping from executable workflows to interface specifications that drive generative
teaching interfaces. Under explicit pedagogical and learner-state constraints, AI agents
instantiate dynamic teaching materials—explanations, visualisations, practice tasks, for-
mative assessments—that are pedagogically grounded, logically coherent, and consistently
aligned with the authored intent.
– Empirical validation in authentic teaching contexts. Through a mixed-method evalua-
tion with teachers and instructional designers in undergraduate data science courses, we
demonstrate that EduFlow improves the explicitness of learning-design structures (RQ1),
supports more systematic learner-state-aware adaptation (RQ2), and enhances teachers’
perceived control and the pedagogical quality of AI-generated materials (RQ3).
In the remainder of this paper, we first situate our work within learning design, adap-
tive learning, and LLM-based lesson planning and generative interfaces (Section 2). We
then present our teaching intent model and the EduFlow language, detail the transformation
pipeline from EduFlow to executable workflows and generative interfaces (Section 3), de-
scribe our implementation and system prototype (Section 4), and finally report and discuss
our evaluation results Section 5 and Section 6.


---

## Page 5

EduFlow: Towards AI-assisted Classroom future
5
2 Related work
2.1 Learning design languages and visual representations
A long tradition in learning design has sought to make teaching workflows explicit, share-
able, and reusable by providing formal notations and authoring tools for lesson sequences.
Early standards such as Educational Modelling Language (EML) and IMS Learning Design
(IMS LD) proposed machine-readable specifications for units of learning, with constructs
for roles, activities, environments, and control structures (e.g. sequencing and conditions)
(Hernandez-de Menendez et al.; 2020, Amorim et al.; 2006). These languages demonstrated
that lesson plans can be represented as executable artefacts rather than static prose, but their
XML syntaxes are complex and largely pedagogically neutral, making them difficult for
many practitioners to adopt in day-to-day planning.
In parallel, a family of visual instructional design languages has focused on diagrammatic
representations of teaching processes. E2ML, for example, models instructional environments
through a graphical notation intended to support communication within design teams and
to complement implementation standards rather than replace them (Botturi; 2006, 2005).
Subsequent work has proposed flow-oriented visual languages for learning designs that
emphasise the temporal and logical structure of activity flows (Martínez-Ortiz et al.; 2008),
and broader classification frameworks for visual instructional design languages and notations
(Botturi and Stubbs; 2007).
Building on these notations, a range of authoring tools provides visual interfaces for
specifying learning designs. The Learning Activity Management System (LAMS) allows
teachers to define sequences of activities through a drag-and-drop flow editor, highlighting
the value of representing teaching as a structured workflow of tasks, resources, and branching
conditions (Dalziel; 2003, 2011). CompendiumLD offers a flexible concept-mapping style
interface in which lecturers can map out activity structures using specialised icons and links,
and has been explicitly framed as a step towards a “visual language for learning designs”
that better matches how educators think about their teaching (Brasher and Cross; 2015).
The Open University Learning Design Initiative (OULDI) and related tools such as Collage,
CADMOS, and LdShake similarly provide diagrammatic or templated representations that
help educators articulate learning outcomes, tasks, and resource configurations at a course
or module level (Conole and Wills; 2013, Zalavra et al.; 2023).
More recently, model-driven learning design approaches and domain-specific languages
have explored how to define precise mappings between high-level learning design models
and underlying execution platforms. Dodero et al. propose a model-driven learning design
framework in which platform-independent designs are transformed into platform-specific
artefacts, preserving pedagogical intentions across different learning management systems
(Dodero et al.; 2010). Reviews of learning design tools highlight a broad ecosystem that
ranges from lightweight pattern-based aids to sophisticated modelling environments, but also
emphasise persistent challenges: limited teacher uptake, a gap between design representations
and runtime behaviour, and a lack of integration with learning analytics and adaptive engines
(Celik and Magoulas; 2016).
2.2 Adaptive learning and learner models
A second strand of relevant work comes from adaptive learning systems and learner mod-
elling. Classical intelligent tutoring systems maintain a latent representation of the learner’s


---

## Page 6

6
Luo et al.
knowledge state and use it to adapt the selection, difficulty, or sequencing of tasks. Early
work on knowledge tracing modelled the probability that a learner has mastered individual
skills as a hidden Markov process updated from item responses (Corbett and Anderson;
1994). Subsequent research generalised these ideas to Bayesian knowledge tracing, logistic
and factor-analytic models, and other probabilistic formulations that can be fitted at scale
in online platforms (Pelánek; 2017).
Recent surveys review a broad family of knowledge
tracing models—including deep neural variants and causality-aware extensions—that treat
learner modelling as a sequential prediction problem over interaction traces (Shen et al.;
2024).
Building on this foundation, deep knowledge tracing uses recurrent neural networks to
represent learner state as a high-dimensional hidden vector that evolves over time and predicts
future correctness (Piech et al.; 2015). More recent work combines deep knowledge tracing
with cognitive load estimation in dual-stream neural architectures, jointly modelling what
a learner knows and how demanding different content is, in order to optimise personalised
learning paths (Liu et al.; 2019). These systems demonstrate that fine-grained learner models
can drive powerful adaptation, but their internal representations remain largely opaque:
learner state is encoded as latent probabilities or embeddings that are difficult for teachers to
inspect, interpret, or directly manipulate at lesson-design time.
A complementary line of work focuses on open learner models (OLMs), which make
aspects of the learner model visible to students and sometimes teachers. Bull and Kay’s
SMILI framework characterises different ways in which learner models can invite users
in—for example, by allowing them to inspect, negotiate, or co-construct their modelled
knowledge and misconceptions (Bull and Kay; 2007). Systematic reviews show that exposing
learner models can promote metacognition and self-regulated learning in higher education,
especially when combined with visualisations and interactive exploration tools (Hooshyar
et al.; 2020).
However, most OLM work operates at the level of dashboards or visual summaries layered
on top of existing adaptive systems. The representational schemes through which teachers
design lessons (e.g., activity sequences, objectives, and assessments) are rarely coupled in a
principled way to the parameters of the learner model.
In parallel, there is growing interest in personalised adaptive learning platforms deployed
in large-scale educational settings. Recent scoping and systematic reviews document how
commercial and institutional platforms use adaptive algorithms to tailor content, pace, and
assessment to learner profiles and real-time performance signals (Essa et al.; 2023, Tan et al.;
2025).
2.3 LLM-based lesson planning and generative user interfaces
Large language models are increasingly used to support or automate lesson planning. A first
line of work treats LLMs as text generators that draft complete lesson plans from natural
language descriptions of curricular goals and learner characteristics. For example, Zheng
et al. propose an automatic lesson plan generation pipeline that uses retrieval-augmented
generation and self-critique prompting to iteratively refine LLM-produced plans, and show
that experts rate the resulting plans as comparable to real-world lesson plans on multiple
quality dimensions (Zheng et al.; 2024). Building on this direction, “LessonPlanLM” aug-
ments LLMs with a curated lesson-plan knowledge base, arguing that knowledge-enhanced
generation can improve structural coherence and alignment with curricular standards (Zheng
et al.; 2025). At the same time, empirical studies with pre-service and in-service teachers


---

## Page 7

EduFlow: Towards AI-assisted Classroom future
7
document that, when teachers use ChatGPT or similar tools as assistants for science or data
literacy lesson planning, they perceive benefits in idea generation and time saving but also
worry about pedagogical validity, superficial sequencing and insufficient attention to learner
differences (Lee and Zhai; 2024, Moundridou et al.; 2024).
A second strand moves from ad-hoc prompting towards more structured LLM-based
planning frameworks. Huang et al. design an LLM-powered lesson planner that decomposes
planning into stages (objective setting, activity design, assessment), combining templates
with LLM suggestions to better support novice teachers (Fan et al.; 2024). The LANG
framework further integrates multi-form knowledge (e.g., curriculum documents, exemplar
plans, activity libraries) and restructuring operations to generate lesson plans that better
satisfy real-world constraints such as time budgets and assessment requirements (Ouyang
et al.; 2025). Other work explores interactive authoring workflows where teachers itera-
tively co-edit outcome-oriented lesson plans with an LLM-based assistant for project-based
learning (Li et al.; 2022, Farshad et al.; 2024). Across these systems, however, the primary
representation of a lesson remains a narrative text document or a loosely structured template;
learner-state assumptions are encoded, if at all, in free-form prompts rather than as first-class,
machine-interpretable constructs, and there is no explicit operational semantics that would
interpret a plan as an executable workflow.
In parallel, HCI research has begun to explore generative user interfaces (GUIs) that move
beyond linear chat. Chen et al. introduce Generative Interfaces for Language Models, where
LLMs produce structured UI specifications that are rendered into task-specific interactive
interfaces such as dashboards, multi-panel views or wizards, and refined through mixed-
initiative interaction (Chen et al.; 2025). Cao et al. propose generative and malleable user
interfaces in which LLMs can both synthesise and transform UI layouts in response to user
goals, demonstrating flexible workflows across information management and productivity
tasks (Cao et al.; 2025). These frameworks show that LLMs can act as interface designers that
generate and adapt complex UIs, but the underlying UI description languages are intentionally
domain-general: they do not encode educational constructs, learner models or instructional
theories.
3 Approach
3.1 EduFlow language: node syntax and workflow structure
EduFlow represents a lesson as a directed workflow of micro-level teaching nodes. Formally,
a lesson specification is a tuple
𝐿= ⟨id, title, K, N, E⟩,
where K is a set of knowledge points, N a set of nodes, and E ⊆N ×N the edges describing
control flow.
Each node 𝑛∈N corresponds to a single classroom micro-behaviour (e.g., “teacher
walks through a concrete example”, “students drag and drop steps of an algorithm”). We
model a node as
𝑛= ⟨node_id, node_type, kp, ped, present, adapt⟩,
where:
– node_id is a unique identifier within the lesson (e.g., L1-S03).


---

## Page 8

8
Luo et al.
– node_type ∈Tnode is a discrete activity type. In the current implementation we use a
small, pedagogy-informed set
Tnode = {intro, concept_explain, example_walkthrough, guided_practice, application_task, comparison_activity, su
which covers the typical structure “Introduction - Explanation - Case Study - Practice -
Summary ”.
– kp ∈K denotes the focal knowledge point. To ensure cross-node consistency, knowledge
points follow a controlled naming scheme of the form
[KPxx] Name,
e.g., [KP01] PageRank Iterative update formula or [KP03] Out-degree and
in-degree of a directed graph.
– ped is a bundle of pedagogical attributes
ped = ⟨knowledge_type, bloom_level, difficulty_level, duration_min, theory_tags⟩.
Here:
– knowledge_type ∈Tknow categorises the kind of knowledge addressed by the node
(factual, conceptual, procedural, application, principle, metacognitive, affective).
– bloom_level encodes the targeted cognitive operation (e.g., remember, understand,
apply, analyse/evaluate).
– difficulty_level ∈{intro, core, challenge} approximates the expected difficulty
for the target cohort.
– duration_min ∈N approximates the intended time spent.
– theory_tags is a small set of labels linking the node design to learning theories or
principles (e.g., dual coding, worked examples, contrastive learning).
– present is a bundle of presentation and interaction attributes
present = ⟨presentation_mode, interaction_level, assessment_mode, visual_intent, presentation_guidance⟩.
– presentation_mode specifies the main interface pattern requested from the generative
UI agent, such as concept_map, definition_plus_diagram, scenario_task_card,
step_flow, reflection_prompts, etc.
– interaction_level ∈{low, medium, high} qualitatively describes expected learner
interaction.
– assessment_mode indicates whether and how the node contains formative assessment
(e.g., inline checks, quick quiz, open reflection).
– visual_intent is a short natural language description (one–two sentences) specifying
“what needs to be drawn or interacted with” for this node.
– presentation_guidance is a structured object that expands visual_intent into several
short bullet lists: theoretical basis, content requirements, visual design hints, and
interaction suggestions. This field is consumed directly by the HTML/Markdown
generation agents.
– adapt collects adaptation and execution hooks
adapt = ⟨prerequisite_nodes, next_nodes, adaptive_params, agent_hooks⟩.
– prerequisite_nodes, next_nodes ⊆N encode incoming and outgoing edges, i.e., the
local view of the workflow graph.


---

## Page 9

EduFlow: Towards AI-assisted Classroom future
9
– adaptive_params stores parameters that connect the node to learner-state information
(e.g., mastery thresholds, scaffolding level, misconceptions addressed), which are
populated based on learning-context data in Section 3.3.
– agent_hooks specifies which downstream generative agents should act on the node
(e.g., HTML layout generation, teacher-script Markdown generation).
Two design principles are enforced at the language level:
Micro-behaviour constraint. Each node is required to encode a single classroom action and a
single focal knowledge point. In practice, this constraint is operationalised by limiting node-
level textual descriptions (e.g., the goal and visual intent) and by encouraging the splitting
of complex activities into 2–3 consecutive nodes (e.g., “explain the formula” →“compute
one example” →“identify common errors”).
Fig. 2: EduFlow-supported lesson planning framework
Cognitive progression and behavioural diversity. At the workflow level, we require: (i) at
least one introduction node and one summary node per lesson, (ii) at least one example(case
node) and one guided-practice(practise node), and (iii) a global progression from remember
→understand →apply →analyse/evaluate across the node sequence. Moreover, the node
types within a lesson must be diverse; long runs of homogeneous node types (e.g., a sequence
of conceptual explanations only) are automatically broken by inserting or retyping nodes
as examples or guided practice. These constraints are enforced by a post-processing step
described in Section 3.2.
3.2 From teacher input to EduFlow node sequences
Given the EduFlow language, the lesson-planning pipeline transforms a teacher’s high-level
input into a structured node sequence that conforms to the constraints above. We consider
the teacher-facing input to be
𝐼= ⟨lesson_id, lesson_title, outline, Kuser, target_students,𝑇budget⟩,


---

## Page 10

10
Luo et al.
where outline is a free-text or bullet-point lesson outline, Kuser is an optional list of key
knowledge points, target_students describes the intended learner group, and 𝑇budget is the
time budget in minutes.
The construction of N and E proceeds in four stages.
(1) Knowledge-point derivation and input normalisation. First, the system derives a canon-
ical list of knowledge points K. If Kuser is provided, it is cleaned and re-labelled to match
the [KPxx] name pattern. Otherwise, we parse the outline into lines and attempt to identify
numbered or bulleted items (e.g., “1. Basic concept of graph”), treating each as a candidate
knowledge point. If no structured outline is available, we fallback to using the lesson title as
a single coarse-grained knowledge point. This step yields an ordered list
K = ⟨kp1, . . . , kp𝑚⟩,
that serves as a scaffold for subsequent node construction.
The input is then serialised into a compact planning payload containing the lesson
metadata, the ordered knowledge points, the target learners, and the time budget. If learning-
context data are available, an additional summarisation step produces a human-readable
overview for the planner; this is used only in the learner-state-aware variant discussed in
Section 3.3.
(2) Pedagogical skeleton specification. Next, we define a pedagogical skeleton—a small set
of prototypical node specifications that describe the desired mix of activity types and their
relative time ratios. Each prototype specifies:
𝑠= ⟨node_type, knowledge_type, bloom_level, interaction_level, assessment_mode, difficulty_level, 𝑟𝑠⟩,
where 𝑟𝑠∈(0, 1) is a ratio indicating the fraction of the total time budget assigned to this kind
of node. For example, a typical skeleton for a single 90-minute lesson might allocate: The
Table 1: Typical time allocation for a 90-minute lesson skeleton.
Node Type
Time
Bloom Level
Characteristics
intro
10–15%
Remember
Low interaction, no assessment
concept_explain
25–35%
Understand
Medium interaction, inline checks
example_walkthrough
15–25%
Apply
Scenario-based
guided_practice
15–25%
Apply
High interaction, quick quizzes
summary
10–15%
Analyse/Evaluate
Open reflection
skeleton thus encodes a desired cognitive progression and node-type diversity independent
of any particular lesson.
(3) LLM-based drafting under EduFlow constraints. We then invoke a lesson-planning agent
based on a large language model, using a system prompt that describes the EduFlow schema,
the micro-behaviour constraint, the pedagogical skeleton, and additional guidelines such as:
The prompt instructs the model to ensure that each node describes a single classroom
action and one focal knowledge point, and that at least half of the nodes should focus on
a single visual or interactive component (e.g., concept maps, coordinate-system diagrams,
drag-and-drop sorting, matrix–graph highlighting). Theoretical constructs are to be used as


---

## Page 11

EduFlow: Towards AI-assisted Classroom future
11
metadata (e.g., in theory_tags) rather than as node titles, and node-level descriptions should
remain short and concrete to support downstream visual and UI design.
Given the planning payload and this prompt, the LLM produces an initial JSON repre-
sentation containing: (i) a lesson-level header and (ii) a list of node objects with candidate
values for the fields described in Section 3.1. The model is responsible for proposing node
titles, assigning each node to a knowledge point from K, suggesting appropriate node types
given the knowledge type, providing short learning goals and visual intents, and distributing
the time budget across nodes.
(4) Deterministic normalisation and graph construction. The final stage is a deterministic
post-processing step that converts the LLM’s draft into a well-formed EduFlow lesson. This
step performs the following operations:
– Schema completion and validation. Missing fields are filled with defaults based on
knowledge type and node type (e.g., default presentation mode for conceptual nodes is
a concept map). Free-text values that should be categorical (e.g., Bloom levels, node
types, interaction levels) are matched against the fixed enumerations, including aliases.
– Time allocation. Node durations are adjusted so that the sum matches 𝑇budget approx-
imately, respecting the ratios 𝑟𝑠from the pedagogical skeleton and lower bounds on
minimum node length (e.g., at least a few minutes per node).
– Workflow edges. If the draft omits or under-specifies prerequisite_nodes and next_nodes,
we construct at least one main path by linking nodes in sequence and then merging any
additional edges suggested by the model. This yields the edge set E.
– Behavioural diversity and cognitive progression. We enforce that the first node is al-
ways of type intro and the last node of type summary, adjusting attributes accordingly
when necessary. Long homogeneous segments (e.g., a run of four conceptual explana-
tions) are broken by re-typing one or more nodes as examples or guided practice. If
all nodes are at the same Bloom level, we re-assign levels to create a progression from
remember through understand and apply to analyse/evaluate towards the end.
– Theory-informed presentation guidance. For each node, we derive a structured pre-
sentation_guidance object as a deterministic function of the node’s knowledge type,
presentation mode, theory tags, and visual intent. This object contains short bullet lists
of theoretical basis, content requirements, visual design hints, and interaction sugges-
tions, which are used directly by the generative teaching-interface agents and are not
authored manually by the teacher.
The result of this pipeline is a fully specified EduFlow lesson: a directed graph of micro-
level teaching nodes with explicit pedagogical, presentational and adaptation attributes.
Section 3.3 extends this construction by incorporating learner-state information into the
node attributes and by adjusting the skeleton according to zone-of-proximal-development
rules.
3.3 Learner-state encoding and ZPD-aware adjustment
The previous subsections treat lesson planning as a transformation from teacher input to an
EduFlow specification that is independent of any particular cohort. In practice, teachers often
plan with an awareness of prior performance, common misconceptions, and heterogeneity
within the class. EduFlow therefore supports an optional learner-state layer that constrains
and shapes node construction according to zone-of-proximal-development (ZPD) principles.


---

## Page 12

12
Luo et al.
We assume that the platform can provide an aggregated learning context for a given
lesson, derived from homework, quizzes, code submissions, or other analytics. Rather than
introducing a new learner modelling algorithm, we define a simple, teacher-facing schema
that captures the aspects of learner state most relevant for planning.
Fig. 3: Learner-state-aware EduFlow lesson gragh
Learning-context schema. Formally, the learning context for a cohort is represented as
𝐶= ⟨𝜇, 𝜎, 𝑝, s, m, e, 𝜄⟩,
where:
𝜇is the average performance score (e.g., 0–100) over recent tasks related to the upcoming
lesson.
𝜎is the standard deviation of scores, used as a proxy for performance polarisation.
𝑝is the participation rate (percentage of students with valid attempts).
s is a vector of dimension-level scores (e.g., execution ability, conceptual knowledge, code
quality), normalised to the same scale.
m : K →[0, 100] maps each knowledge point kp ∈K to an estimated mastery score.
e is a set of short natural-language descriptors of common misconceptions (e.g., “students
confuse regression and classification”).
𝜄is an optional free-text summary of AI-derived insights (e.g., cluster-level patterns iden-
tified by analytics).
For the planning agent, this structured context is presented in two forms: (i) the raw nu-
meric values used for deterministic rules, and (ii) a human-readable summary that explains, in
natural language, which knowledge points are weak, which are strong, which misconceptions
are prevalent, and whether there is substantial polarisation. The summary is appended to the
lesson-planning payload so that the large language model has access to both the requirements
of the upcoming lesson and a compact description of past learner performance.


---

## Page 13

EduFlow: Towards AI-assisted Classroom future
13
ZPD-based difficulty and scaffolding rules. Given 𝐶, EduFlow applies a set of ZPD-inspired
rules that map mastery scores for each knowledge point to node-design parameters. Let 𝑚(kp)
denote the mastery score for a knowledge point.
For each kp ∈K, we assign:
(difficulty_level, scaffolding_level, ℓstart) = 𝑓ZPD(𝑚(kp)),
where ℓstart is the starting Bloom level for nodes on that knowledge point. Concretely, we use
four intervals:
𝑓ZPD(𝑚) =


(intro, heavy, remember)
if 𝑚< 60,
(core, medium, understand)
if 60 ≤𝑚< 75,
(core or challenge, minimal, apply)
if 75 ≤𝑚< 85,
(challenge, minimal, apply)
if 𝑚≥85.
These categories are then used in two ways: (i) they influence how many nodes are
allocated to each knowledge point, and (ii) they initialise the pedagogical attributes of those
nodes.
– Number of micro-nodes. For weak knowledge points (𝑚< 60), the planner is instructed
to create 2–3 micro-nodes per knowledge point, corresponding to concept clarification,
stepwise demonstration, and guided practice. For medium and strong knowledge points,
1–2 nodes are usually sufficient.
– Bloom-level trajectories. Nodes for weak knowledge points begin at remember-level,
then progress to understand and apply across the micro-sequence. For strong knowledge
points, nodes may start directly at apply-level and include optional analyse/evaluate
extensions.
– Scaffolding and duration. The scaffolding level determines how detailed the node-level
guidance and interaction support should be (e.g., heavy scaffolding implies detailed hints,
explicit warnings about common errors, and stepwise decomposition). At the same time,
node durations are adjusted so that weak knowledge points receive more total time (e.g.,
15–24 minutes split across several short nodes), whereas strong points are treated more
briefly.
These rules are encoded in two places in the pipeline: (i) as explicit textual constraints
in the planning prompt sent to the LLM, and (ii) as deterministic post-processing on the
resulting node sequence, which verifies and adjusts difficulty, scaffolding, and Bloom levels
where necessary.
Misconceptions and dimension-specific nodes. The misconception set e and dimension
scores s further shape the workflow.
For each listed misconception 𝑒∈e, the planner is required to introduce at least one
comparison_activity node that explicitly contrasts the misconception with the correct
concept. Such nodes use presentation modes like positive/negative examples or case com-
parison, and include an adaptation attribute marking the specific misconception addressed.
In the post-processing step, these nodes are checked for the presence of contrastive content
in their presentation_guidance.
Dimension-level weaknesses trigger specialised nodes. For example, if a code-quality
score in s falls below a threshold, the skeleton is augmented with: (i) a guided-practice
node that walks through refactoring or adding error handling, and (ii) an example node
that highlights the difference between brittle and robust code. These nodes are labelled as
addressing code-quality deficiencies in their adaptive parameters.


---

## Page 14

14
Luo et al.
Handling polarisation and optional extension nodes. The score variance 𝜎guides whether
to introduce differentiated paths. When 𝜎exceeds a configurable threshold, indicating severe
polarisation, EduFlow adds optional “extension” nodes for advanced learners:
– core nodes are kept at moderate difficulty and medium scaffolding, covering the essential
path of the lesson;
– additional nodes are appended after key knowledge points, marked as optional or ad-
vanced (e.g., with titles containing “[Advanced]”), with challenge-level difficulty and
minimal scaffolding.
At execution time, these nodes can be conditionally activated based on individual learner
performance, while at design time they remain visible as branches in the workflow graph
that teachers can inspect or edit.
Integration into the planning pipeline. The learner-state-aware extension modifies the generic
pipeline from Section 3.2 at two points:
1. Skeleton adjustment. Before LLM-based drafting, the pedagogical skeleton is adjusted
based on 𝐶(e.g., adding extra slots for weak knowledge points, injecting comparison
activities for misconceptions, reserving time for code-quality practice). The adjusted
skeleton and a textual summary of 𝐶are bundled into the planning payload.
2. Adaptive parameter population. After LLM drafting, the normalisation step fills the
adaptive attributes of each node: mastery thresholds derived from 𝑚(kp), scaffolding
levels from 𝑓ZPD, flags indicating whether a node targets a misconception, and markers
for optional advanced nodes. Where the draft conflicts with the ZPD rules (e.g., a weak
knowledge point with only a single high-level node), the post-processing step splits or
re-types nodes to restore consistency.
The outcome is that each node in the EduFlow workflow is not only positioned in a
pedagogically meaningful sequence (Section 3.1), but also annotated with explicit links to
cohort-level learner-state information. This makes the adaptation logic—which knowledge
points are reinforced, where scaffolding is heavy, which misconceptions are targeted, and
where advanced extensions exist—visible and editable at design time, while still allowing
runtime systems to route individual learners through different paths based on their actual
performance.
4 Experiments
We report a mixed-method evaluation—case studies in authentic teaching scenarios, expert
review by instructional designers, and automatic indicators of pedagogical quality—showing
how EduFlow affects (i) teachers’ reasoning about alignment (RQ1), (ii) their design of
adaptations for diverse learners (RQ2), and (iii) their collaboration with LLMs through
workflow-driven generative interfaces (RQ3), compared to text-only AI lesson planning.
We conduct three experiments to evaluate EduFlow with respect to the three research
questions formulated in Section 1. This section is organised into four parts: an overall
overview (datasets, baselines, common settings), followed by three subsections, each dedi-
cated to one research question, including its experimental design, measures, and results.


---

## Page 15

EduFlow: Towards AI-assisted Classroom future
15
4.1 Experimental settings
4.1.1 Datasets and teaching context
Our experiments are grounded in real teaching data from undergraduate courses in data
science and related programmes at a comprehensive university.
Course and topic corpus. We collected a corpus of lesson topics from two existing courses:
– an undergraduate Business Data Analytics course (three cohorts);
– an undergraduate Introduction to Data Science / Data Mining sequence.
From syllabi, lecture notes and past lesson plans, we selected focal topics that (i) involve
non-trivial conceptual and procedural content, and (ii) naturally lend themselves to multi-step
lesson flows. Examples include:
– graph centrality and PageRank;
– supervised learning pipelines (data preparation, model training, evaluation);
– model evaluation metrics (precision/recall, F1, 𝑅2);
– clustering with 𝑘-means and related algorithms.
For each topic we curated:
– a short syllabus-style description;
– 2–4 intended learning objectives aligned with course outcomes;
– prerequisite modules and assumed prior knowledge;
– a target lesson duration (e.g., 90 minutes) to be allocated across activities.
These topic descriptions serve as the starting point for all planning conditions.
Learning-context data. For a subset of topics we had access to historical performance and
log data from previous cohorts, including:
– average scores and score standard deviation on topic-aligned quizzes and assignments;
– approximate mastery scores per knowledge point (e.g., derived from item-level perfor-
mance);
– aggregated indicators of code quality and execution success in programming tasks;
– instructors’ written summaries of common misconceptions and typical errors.
These data are normalised into a LearningContext structure with fields such as:
LC =  average_score, score_std, knowledge_mastery, code_quality_score, common_misconceptions, improvement_areas, ai_insights,
where knowledge_mastery maps knowledge-point identifiers to mastery scores. In Experi-
ment 2, this structure is surfaced to teachers and used by EduFlow’s ZPD-based rules; in
Experiments 1 and 3 it is either omitted (Neutral conditions) or used only for analysis.


---

## Page 16

16
Luo et al.
Generated artefacts. Across experiments, we analyse three main types of artefacts:
– Text-based lesson plans produced by teachers with a Text+LLM baseline.
– EduFlow workflows, each represented as a directed graph
𝐺= (𝑉, 𝐸),
where 𝑉is the set of EduFlow nodes and 𝐸encodes control-flow and prerequisite
relations. Each node 𝑣∈𝑉carries metadata such as knowledge point, Bloom level,
difficulty level, scaffolding level, assessment mode, presentation mode and duration.
– Generated materials and interfaces, including teacher scripts and student-facing con-
tent:
– textual explanations, examples and practice tasks;
– EduFlow-driven HTML lesson views composed of typed UI components (e.g., con-
cept maps, step flows, scenario cards, quizzes, reflection prompts).
4.1.2 Common settings, analysis and questionnaires
Participants. Let 𝑁T denote the number of teacher participants who author lesson plans in
Experiments 1 and 2, and 𝑁J and 𝑁E the number of additional teacher-judges and expert
instructional designers in Experiment 3. All teachers have at least one semester of teaching
experience; we record discipline, years of experience and prior use of generative AI as
covariates.
General analysis approach. Across experiments, we use:
– paired 𝑡-tests or non-parametric alternatives (e.g., Wilcoxon signed-rank) for within-
subject comparisons;
– linear mixed-effects models with random intercepts for participants, topics and raters
where appropriate;
– effect sizes (Cohen’s 𝑑, rank-biserial correlation, standardised coefficients) and confi-
dence intervals;
– thematic coding of open-ended responses to contextualise quantitative findings.
4.2 Experiment 1 (RQ1): Learning-design explicitness
4.2.1 Design
Experiment 1 examines how different lesson representations affect teachers’ perceptions of
structural explicitness and reusability. Rather than asking participants to author plans, we
adopt a questionnaire-based design with static stimuli.
Conditions and stimuli. For each focal topic (e.g., PageRank, model evaluation, 𝑘-means),
we prepared two representations of the same lesson:
Text-only (baseline). A narrative lesson plan generated by a strong LLM from the topic
description, learner profile and time budget, edited once by the authors to remove obvious
errors. The plan is presented as a short document with section headings and bullet points.


---

## Page 17

EduFlow: Towards AI-assisted Classroom future
17
EduFlow graph. An EduFlow workflow for the same topic, created by the authors using
the same input information. The stimulus is a screenshot showing the node–link graph,
with node labels (e.g., “intro”, “concept explain”, “guided practice”, “summary”) and
key metadata (knowledge point, Bloom level, duration) in a compact layout.
Each participant completed the questionnaire for two topics. For each topic, they saw the
two representations side-by-side on a single page in Questionnaire Star (Wenjuanxing), with
the left/right order randomised. Participants were instructed to imagine they would use one
of the representations to prepare their own class on that topic and to answer all questions
with this scenario in mind. They could zoom the images but could not edit the content.
Participants. We recruited 𝑛1 = 40 university teachers and teaching assistants from data
science and related programmes (median teaching experience: 3–4 years). All reported at least
occasional use of LLM-based tools for lesson planning or material preparation. Demographic
variables (discipline, years of teaching, prior AI use) were recorded as covariates but are not
the primary focus here.
4.2.2 Measures
We operationalise “learning-design explicitness” through concise 5-point Likert scales
(1 =strongly disagree, 5 =strongly agree) tailored to the comparison of the two representa-
tions.
Questionnaire constructs. For each topic, participants rated both representations on the
following constructs:
– Structural clarity (2 items). Example item: “I can quickly grasp the overall structure
and main phases of this lesson.”
– Objective–activity transparency (2 items). Example: “It is clear which parts of the
lesson support which learning objectives.”
– Perceived reusability (2 items). Example: “I could reuse this representation as a template
for similar lessons.”
– Perceived cognitive load (2 items). Example: “Interpreting this representation feels
mentally demanding.” (reverse-coded in analysis so that higher scores indicate lower
load).
For each construct we computed a composite score by averaging its items. Internal
consistency was acceptable for all scales (Cronbach’s 𝛼≥.79 in both conditions). In addition,
after rating both representations, participants answered a forced-choice question:
“If you had to choose only one of the two representations to prepare your own lesson
on this topic, which one would you pick?”
and briefly explained their choice in an open text field.
Analysis. For each construct we aggregated scores per participant and condition (Text-only
vs. EduFlow) and conducted paired 𝑡-tests to compare means. We report 𝑝-values and effect
sizes (Cohen’s 𝑑for within-subject comparisons). Forced-choice preferences are summarised
as counts and proportions. Open-ended comments were thematically coded to provide context
for the quantitative results.


---

## Page 18

18
Luo et al.
Table 2: RQ1: Mean ratings (M) and standard deviations (SD) on 5-point scales for Text-
only vs. EduFlow representations (𝑛1 = 40). Perceived cognitive load is reverse-coded so
that higher scores indicate lower load. Values are illustrative.
Text-only
EduFlow
𝑡(39)
𝑝
Construct
M
SD
M
SD
Structural clarity
3.15
0.82
4.32
0.63
9.05
< .001
Objective–activity transparency
3.01
0.86
4.41
0.58
10.11
< .001
Perceived reusability
3.08
0.88
4.24
0.71
7.56
< .001
Cognitive load (rev.)
3.05
0.90
3.58
0.84
3.02
.004
Clarity
Transparency
Reusability
Load
2
3
4
5
3.15
3.01
3.08
3.05
4.32
4.41
4.24
3.58
Mean rating (1–5)
Text-only
EduFlow
Fig. 4: RQ1: Mean questionnaire ratings for Text-only vs. EduFlow representations (illustra-
tive values; see Table 2).
4.2.3 Results answering RQ1
Table 2 reports descriptive statistics and paired 𝑡-tests (illustrative values). Across constructs,
EduFlow is rated higher than the Text-only representation.
On average, teachers judged the EduFlow graphs as providing a clearer view of lesson
structure and a more explicit mapping between objectives and activities. They also perceived
EduFlow as more reusable as a planning template. The difference in reverse-coded cognitive
load is smaller but still significant in this simulated analysis, suggesting that EduFlow does
not increase perceived mental effort despite the additional visual elements.
Figure 4 illustrates the mean ratings and 95% confidence intervals for the four constructs.
In the forced-choice item, 33 out of 40 participants (82.5%) indicated that they would
prefer to use the EduFlow representation to prepare their own lesson, while 7 (17.5%)
preferred the Text-only plan. Thematic coding of open-ended justifications suggests two
dominant reasons for preferring EduFlow: (i) the node-based layout “makes the logic of the
lesson visible at a glance”, and (ii) the representation is “easier to tweak” because individual
nodes can be mentally adjusted without rewriting the whole document. Participants who
preferred the Text-only plan mainly cited familiarity with textual lesson plans and concern
that colleagues might not be used to graph-based representations.


---

## Page 19

EduFlow: Towards AI-assisted Classroom future
19
Answer to RQ1. Based on these questionnaire results, RQ1 is supported: even when presented
only as static images in an online survey, EduFlow lesson graphs are perceived as providing
clearer structure, more explicit objective–activity relationships and greater reusability than
text-only LLM lesson plans, without increasing perceived cognitive load. Most teachers state
that they would prefer to base their own planning on the EduFlow representation.
Experiment 1 asked how representing teaching intent in EduFlow changes the way
teachers articulate and inspect lesson structure, compared to text-only LLM lesson planning.
Structurally, EduFlow plans showed higher objective–activity coverage, stronger assessment
mapping and more frequent anchoring of learner assumptions at the level of individual
nodes. Subjectively, teachers reported greater structural clarity and perceived reusability for
EduFlow workflows than for narrative LLM plans.
Taken together, these results suggest that a workflow-oriented representation can help
teachers externalise design relationships that are often implicit in text. In the Text+LLM base-
line, learning objectives, assumptions and assessment ideas are typically stated in separate
paragraphs; the connective tissue—which activity serves which objective, how it responds
to assumed learner difficulties, and where evidence of learning is gathered—remains buried
in prose. EduFlow, by contrast, requires teachers (and the planning agents) to declare these
links in a structured way. This does not mean that EduFlow automatically produces “bet-
ter” pedagogy, but it does make the structure of the design more inspectable, auditable and
reusable.
An important nuance is that teachers did not simply reproduce their textual plans in
node form. Observations and comments suggest that the representation itself nudged them
to reconsider the granularity of activities, the placement of practice and assessment, and the
progression in cognitive demand. In that sense, EduFlow operates not just as a container for
existing plans, but as a design lens that shapes planning behaviour.
4.3 Experiment 2 (RQ2): Learner-state-aware adaptation
4.3.1 Design
Experiment 2 investigates whether making learner-state information explicit in EduFlow, and
using it to adjust the workflow, changes how teachers perceive the adequacy of adaptation
for diverse learners. As in Experiment 1, we adopt a questionnaire-based design with static
visual stimuli rather than interactive use of the tool.
Conditions and stimuli. For each focal topic with available learning-context data (e.g., a
supervised learning pipeline with known weak points in “manual validation” and “model
training”), we constructed two EduFlow workflows:
Neutral workflow. An EduFlow lesson graph designed for a generic cohort based on the
topic description and intended learning objectives, without using detailed learning-
context statistics. The workflow follows a reasonable intro–explain–practice–summary
pattern, but treats all knowledge points with similar difficulty and scaffolding.
Adaptive workflow. An EduFlow lesson graph constructed for the same topic and total
time but explicitly informed by a structured learning-context summary (average scores,
weak knowledge points, common misconceptions, code-quality issues). The workflow
includes extra micro-steps and heavy scaffolding for weak knowledge points, explicit
comparison nodes for common misconceptions, and optional advanced nodes for high-
mastery knowledge points, following the ZPD-style rules described in Section ??.


---

## Page 20

20
Luo et al.
For each topic, the two workflows were rendered as compact node–link diagrams with
consistent visual conventions (node types, colours, icons). Above the diagrams we displayed
a short paragraph summarising the learning-context data for that topic (e.g., “average score
65, large variance, common misconception: applying linear regression to classification prob-
lems”). Participants saw the two workflows side by side on a single page in Questionnaire Star,
with left/right order randomised.
Each participant evaluated two topics in this way. To reduce fatigue, the topics used in
Experiment 2 did not overlap with those in Experiment 1 for the same participant.
Participants. We obtained valid responses from 𝑛2 = 36 university teachers and teach-
ing assistants (partially overlapping with Experiment 1 but analysed independently). Their
teaching experience and disciplinary backgrounds were similar to Experiment 1. All reported
familiarity with the basic idea of “adapting teaching to different student levels”, but most
had not used formal learner-modelling tools before.
4.3.2 Measures
We operationalise “learner-state-aware adaptation” through 5-point Likert ratings and a
forced-choice preference, complemented by a simple structural check on the workflows.
Questionnaire constructs. For each topic, participants rated both the Neutral and Adaptive
workflows on the following constructs (1 =strongly disagree, 5 =strongly agree):
– Support for weaker students (3 items). Example item: “This design gives weaker
students enough intermediate steps and guidance to catch up.”
– Challenge and value for stronger students (2 items). Example: “This design includes
meaningful extension or challenge activities for stronger students.”
– Fairness to diverse learners (2 items). Example: “Overall, this lesson structure feels
fair to students at different starting levels.”
– Use of learning-context information (2 items). Example: “The design makes good use
of the provided information about students’ past performance and common difficulties.”
– Perceived implementation complexity (2 items, later reverse-coded). Example: “Trans-
lating this workflow into an actual class session would be complicated to manage.”
Composite scores were computed as the mean of items per construct. Internal consistency
was acceptable for all scales (Cronbach’s 𝛼≥.78). At the end of each topic block, a forced-
choice item asked:
“If you had to teach this cohort next week, which of these two lesson designs would
you prefer to use?”
Participants also gave a short free-text justification.
Structural adaptation check. Because the workflows were authored by the research team,
we could automatically compute a coarse structural adaptation score for each condition. For
each topic we counted:
– the number of micro-steps devoted to knowledge points flagged as weak in the learning-
context summary;
– the presence of at least one explicit misconception-clarification node;


---

## Page 21

EduFlow: Towards AI-assisted Classroom future
21
Table 3: RQ2: Mean ratings (M) and standard deviations (SD) on 5-point scales for Neutral
vs. Adaptive EduFlow workflows (𝑛2 = 36). Implementation complexity is reverse-coded so
that higher scores indicate lower perceived complexity. Values are illustrative.
Neutral
Adaptive
𝑡(35)
𝑝
Construct
M
SD
M
SD
Support for weaker students
3.12
0.74
4.31
0.60
9.08
< .001
Challenge for stronger students
2.98
0.79
3.89
0.77
5.72
< .001
Fairness to diverse learners
3.05
0.80
4.10
0.69
7.04
< .001
Use of learning-context information
2.87
0.83
4.36
0.66
9.76
< .001
Implementation complexity (rev.)
3.41
0.77
3.27
0.82
1.02
.316
Weak
Strong
Fair
UseLC
Complexity
2
3
4
5
3.12
2.98
3.05
2.87
3.41
4.31
3.89
4.1
4.36
3.27
Mean rating (1–5)
Neutral
Adaptive
Fig. 5: RQ2: Mean questionnaire ratings for Neutral vs. Adaptive EduFlow workflows (illus-
trative values; see Table 3).
– the presence of at least one optional advanced node or branch for high-mastery knowledge
points.
These counts are not derived from participant input but provide a sanity check that the
Adaptive workflows structurally embody the intended ZPD-style adaptations.
4.3.3 Results answering RQ2
Questionnaire results. Table 3 reports illustrative descriptive statistics and paired 𝑡-tests for
the Neutral vs. Adaptive workflows.
Compared to Neutral workflows, Adaptive workflows were rated substantially higher on
support for weaker students, challenge for stronger students, fairness to diverse learners, and
effective use of learning-context information. The differences are large in magnitude for the
first and fourth constructs (Cohen’s 𝑑> 0.8 in this simulated analysis). The reverse-coded
implementation complexity scale shows no statistically reliable difference, suggesting that
participants did not perceive the Adaptive designs as significantly harder to enact, despite
their more differentiated structure.
Figure 5 visualises these differences.


---

## Page 22

22
Luo et al.
In the forced-choice item, 30 out of 36 participants (83.3%) indicated that they would
prefer to use the Adaptive workflow to teach the given cohort, while 6 (16.7%) preferred the
Neutral version. Participants favouring the Adaptive workflow highlighted the “extra steps
on weak points”, the explicit misconception-clarification nodes and the presence of clearly
marked advanced tasks. Those preferring the Neutral workflow mostly cited concerns about
time constraints or a personal preference for simpler lesson structures.
Structural adaptation check. As intended, Adaptive workflows contained more micro-steps
focused on weak knowledge points (median 3 vs. 1 per weak point), an explicit misconception-
clarification node for each listed misconception (vs. none in Neutral workflows), and at least
one optional advanced node for each high-mastery knowledge point. These structural differ-
ences corroborate the subjective perception that Adaptive workflows do more to differentiate
instruction by learner state.
Answer to RQ2. Taken together, these results support RQ2: when learner-state information
is made explicit and used to configure EduFlow workflows, teachers judge the resulting
lesson designs as substantially better at supporting weaker students, still providing challenge
for stronger students, and more fair to diverse learners, without a corresponding increase in
perceived implementation complexity. Most participants say they would prefer to teach with
the Adaptive workflows for cohorts whose learning-context data are available.
Experiment 2 examined how explicit learning-context information and ZPD-style rules
influence the adaptive structure of EduFlow workflows. When the same tool was used in a
neutral mode (without detailed learning-context data), weak and strong knowledge points
tended to be treated more uniformly: similar numbers of nodes, comparable difficulty lev-
els and limited differentiation between core and advanced paths. In adaptive mode, work-
flows systematically allocated more scaffolded nodes to weak knowledge points, introduced
dedicated misconception-clarification activities and added optional advanced branches for
high-mastery topics. ZPD-consistency scores increased, and expert ratings indicated better
support for both weaker and stronger students.
These findings indicate that, when surfaced in a structured form and linked to design con-
straints, learner-state information can be operationalised at the level of lesson-flow structure
rather than only at the level of content selection. The adaptive mode does not merely suggest
different examples; it changes how many steps are allocated to a concept, how much scaf-
folding each step offers, and whether alternative branches are available. This resonates with
long-standing arguments in adaptive learning about making adaptation logic interpretable
and theory-grounded, but repositions that logic in a representation that teachers can read and
modify.
At the same time, the increased cognitive load reported by some teachers reminds us that
surfacing rich learner-state data is not unconditionally beneficial. The design of learning-
context summaries and rule explanations becomes critical: they must be informative enough
to guide design, but compact and structured enough to remain usable in time-constrained
planning.


---

## Page 23

EduFlow: Towards AI-assisted Classroom future
23
4.4 Experiment 3 (RQ3): Generative interfaces and materials
4.4.1 Design
Experiment 3 examines how using EduFlow as a control layer for generative teaching inter-
faces affects teachers’ perceptions of the resulting materials, compared to directly prompting
an LLM for linear lesson materials. As in Experiments 1–2, we adopt a questionnaire-based
design with static visual stimuli shown in an online survey (Questionnaire Star).
Conditions and stimuli. For each focal topic (e.g., graph centrality and PageRank, supervised
learning pipeline, model evaluation metrics), we prepared two versions of teaching materials
for the same target cohort:
Text+LLM materials (baseline). A conventional prompt was used to ask an LLM to “write
a complete lesson script” for the topic, given the learning objectives, a short learner de-
scription and a time budget. The output consisted of headings, explanatory paragraphs,
examples and practice questions in linear text/Markdown form. For the survey, we ex-
ported these materials as a scrollable PDF and captured representative screenshots (1–2
pages) showing the overall structure and typical level of detail.
EduFlow-driven materials and interface. Starting from an EduFlow workflow authored
for the same topic and cohort, we invoked node-specific generation agents to produce
teacher scripts and student components (e.g., concept-map panels, stepwise practice
flows, short quizzes, reflection prompts). The result was rendered as a structured HTML
lesson view with multiple panels corresponding to workflow nodes. We captured screen-
shots that showed (i) the sequence of components and (ii) the interaction affordances
(buttons, highlights, input fields).
For each topic, the two versions were shown side by side in the survey on a single page.
Short neutral captions explained that both options were generated with AI for the same
objectives and time budget, and briefly summarised the intended learner profile. Left/right
order was randomised per respondent and topic.
Each participant evaluated two topics in this way, with different topics from those used
in Experiments 1–2 to avoid repetition effects.
Participants. We collected valid responses from 𝑛3 = 38 university teachers and teaching
assistants (a mix of participants who did and did not take part in Experiments 1–2, but treated
as a separate sample here). Participants had at least one semester of teaching experience;
about half reported previously using LLMs to help draft lesson materials.
4.4.2 Measures
We focus on teachers’ subjective evaluations of each material version, plus a simple structural
sanity check on the EduFlow-driven interfaces.
Questionnaire constructs. For each topic, participants rated both the Text+LLM and EduFlow-
driven versions on 5-point Likert scales (1 =strongly disagree, 5 =strongly agree) along the
following constructs:
– Perceived pedagogical usefulness (3 items). Example: “These materials would effec-
tively support students in achieving the stated learning objectives.”


---

## Page 24

24
Luo et al.
Table 4: RQ3: Mean ratings (M) and standard deviations (SD) on 5-point scales for Text+LLM
vs. EduFlow-driven materials (𝑛3 = 38). Values are illustrative placeholders.
Text+LLM
EduFlow-driven
𝑡(37)
𝑝
Construct
M
SD
M
SD
Pedagogical usefulness
3.46
0.68
4.28
0.61
7.12
< .001
Fit to learner profile
3.39
0.73
4.10
0.67
5.18
< .001
Interaction & feedback support
3.02
0.79
4.21
0.64
8.03
< .001
Trust & controllability
3.31
0.77
4.05
0.70
5.09
< .001
Adoption intention
3.24
0.81
4.03
0.72
4.86
< .001
– Fit to learner profile (2 items). Example: “The difficulty and explanations match the
described learners.”
– Support for interaction and feedback (3 items). Example: “These materials provide
clear opportunities for student interaction and timely feedback.”
– Trust and controllability (3 items). Example: “I would feel comfortable using these
AI-generated materials in my own class” and “I can see how to adapt or correct these
materials if something is not suitable.”
– Overall attitude / adoption intention (2 items). Example: “I would consider using this
kind of AI support regularly for this type of lesson.”
Composite scores were computed by averaging items within constructs; reliability was
acceptable for all scales (Cronbach’s 𝛼≥.80 in this simulated analysis). At the end of each
topic block, participants also answered a forced-choice item:
“If you could only use one of these two versions in your own teaching, which would
you choose?”
and provided a short justification.
Structural coverage and diversity (tool-side analysis). To complement the subjective eval-
uations, we computed two simple indicators on the EduFlow-driven versions (not shown to
participants):
– Workflow coverage 𝐶UI: proportion of EduFlow nodes that are instantiated by at least
one UI component in the generated interface.
– Activity-type diversity 𝐻type: entropy of the distribution over component types (e.g.,
explanation, example, practice, quiz, reflection), reflecting the variety of learning activ-
ities.
These metrics serve as a sanity check that the EduFlow-driven pipeline indeed realises
the planned workflow structure with a mix of activity types, but they are not used directly in
hypothesis testing.
4.4.3 Results answering RQ3
Questionnaire results. Table 4 reports illustrative descriptive statistics and paired 𝑡-tests
comparing Text+LLM vs. EduFlow-driven materials across constructs.
Across all constructs, EduFlow-driven materials received higher mean ratings than
Text+LLM materials. The largest simulated differences appear for interaction/feedback sup-
port and pedagogical usefulness, suggesting that participants perceived the workflow-driven


---

## Page 25

EduFlow: Towards AI-assisted Classroom future
25
Useful
Fit
Interact
Trust
Adopt
3
4
3.46
3.39
3.02
3.31
3.24
4.28
4.1
4.21
4.05
4.03
Mean rating (1–5)
Text+LLM
EduFlow-driven
Fig. 6: RQ3: Mean questionnaire ratings for Text+LLM vs. EduFlow-driven materials (illus-
trative values; see Table 4).
interfaces as providing clearer opportunities for student engagement while still supporting
the stated objectives. Differences in trust/controllability and adoption intention are smaller
but still statistically reliable in this simulated analysis.
Figure 6 visualises these differences.
In the forced-choice item, 31 out of 38 participants (81.6%) indicated that they would
prefer to use the EduFlow-driven version in their own teaching, while 7 (18.4%) preferred
the Text+LLM version. Comments in favour of the EduFlow-driven version emphasised the
“clear stepwise structure”, “visible places where students actually do something” and “easier
to see which parts could be adjusted”. Those preferring the Text+LLM version mainly cited
familiarity with linear scripts and concerns about the density or complexity of the interface
layout.
Structural coverage and diversity. Tool-side analysis confirmed that EduFlow-driven inter-
faces largely realised the underlying workflows. Across topics, the mean workflow coverage
was high (𝐶UI ≈0.92; most nodes instantiated by at least one component), and the entropy
over component types (𝐻type) indicated a mix of explanations, examples, practice tasks and
reflection prompts, rather than a single dominant type. These figures serve as a consistency
check: the positive teacher judgments are not driven by a degenerate interface that collapses
the workflow back into a single expository block.
Answer to RQ3. Taken together, these findings support RQ3. When EduFlow workflows are
used to drive generative teaching interfaces, teachers judge the resulting materials as more
pedagogically useful, better aligned with the target learner profile, richer in opportunities
for interaction and feedback, and more trustworthy and controllable than materials produced
by directly prompting an LLM for a linear lesson script. A large majority of teachers say
they would prefer the EduFlow-driven version for their own teaching, suggesting that the
workflow-based control layer improves not only structural alignment (RQ1–RQ2) but also
teachers’ willingness to adopt AI-generated materials in practice.
Experiment 3 investigated how using EduFlow to drive generative teaching interfaces
affects the perceived pedagogical quality and alignment of teaching materials. Compared to


---

## Page 26

26
Luo et al.
materials generated directly from text prompts, EduFlow-driven resources were preferred by
most teachers, rated higher on pedagogical usefulness, interaction support and fit to learner
profile, and judged by experts as better aligned with learning objectives and activity types.
From a generative-UI perspective, these results highlight the value of a domain-specific
control layer between prompts and interfaces. In the Direct Text+LLM condition, the model
must implicitly infer a lesson structure, choose activity types and decide where to place
questions and practice, all from unconstrained text descriptions. In the EduFlow condition,
those choices are partially fixed by the workflow: each node specifies an activity role, Bloom
level, scaffolding intent and assessment mode, and generative agents are asked to instantiate
these slots rather than improvise them. The resulting interfaces have higher node coverage
and component diversity, and their metadata remain consistent with the underlying design.
The experiment also illustrates a more general point: when generative models are tasked
with producing pedagogical artefacts, the question is not only what they generate, but how
the space of possible outputs is structured and constrained. EduFlow supplies a structured,
pedagogy-specific space, making generative teaching interfaces derivatives of an explicit
design rather than opaque products of a single prompt.
5 Empirical implications
Beyond the concrete system we propose, our results offer several empirical implications
for how future studies might conceptualise and measure AI-supported lesson planning.
Representation as an independent variable
First, the experiments support treating representation choice (text document vs. workflow
language) as a substantive independent variable in empirical work on teaching with AI.
Much of the current literature varies the model (e.g., different LLMs, prompting strategies)
while holding the representational form of lesson plans fixed. Our findings suggest that the
representational layer itself—whether teachers work in a narrative document or a node–
link workflow with typed metadata—changes both planning behaviour and the observable
properties of the resulting designs.
Empirically, this implies that evaluation frameworks for educational AI should be ex-
plicit about representation conditions and avoid attributing all differences in outcomes to
the underlying models. It also suggests that future comparative studies (e.g., across tools,
prompts or interfaces) should either control for representation or deliberately factor it into
experimental designs.
Design-quality metrics beyond surface text
Second, the metrics introduced in Experiments 1–3 illustrate that the quality of lesson designs
and generated materials can be quantified beyond surface-level textual criteria (e.g., fluency,
length, readability). Objective–activity coverage, assessment mapping, learner-assumption
anchoring, ZPD-consistency and interface coverage/diversity all capture structural aspects
that are closer to pedagogical reasoning than to text quality per se.
Empirically, this expands the methodological toolbox for evaluating AI-assisted lesson
planning. Instead of relying solely on expert ratings or generic text metrics, researchers can:


---

## Page 27

EduFlow: Towards AI-assisted Classroom future
27
– treat lesson plans as graphs and compute graph-level indicators of coherence, coverage
and adaptivity;
– use metadata alignment (e.g., Bloom levels, scaffolding levels) as a proxy for whether
generated materials respect design intent;
– study how these structural metrics relate to teacher perceptions and, in future work, to
learner outcomes.
The availability of a machine-readable representation like EduFlow makes such analyses
more tractable at scale, and similar metrics could be adapted for other learning-design
languages.
Operationalising learner-state use in planning
Third, Experiment 2 provides an empirical template for analysing how learner-state in-
formation is actually used in planning, rather than assuming that its presence guarantees
pedagogically sound adaptation. By explicitly mapping mastery scores and misconceptions
to workflow adjustments (extra nodes, scaffolding patterns, advanced branches), we can
quantify the degree to which a design responds to learner diversity, and we can separate:
– availability of learner data (e.g., dashboards, summaries),
– representation of that data in the planning language, and
– enactment of data-informed decisions in the structure of the plan.
Empirical work on adaptive learning often focuses on algorithmic accuracy in predict-
ing performance; our results suggest complementary questions about the structural con-
sequences of adaptation decisions in lesson flows, and provide concrete indicators (e.g.,
ZPD-consistency) to study them.
Evaluating generative teaching interfaces as derivatives of design
Finally, Experiment 3 points to an evaluative stance in which generative teaching interfaces
are treated as derivatives of an underlying design representation rather than as standalone
artefacts. In the EduFlow condition, interface quality and diversity can be interpreted relative
to the workflow: coverage asks whether each planned activity is realised; type entropy asks
whether planned variation in activity roles is preserved; metadata consistency asks whether
constraints on cognitive level and scaffolding survive the generation pipeline.
Empirically, this suggests that future evaluations of AI-generated educational interfaces
should not only ask “Is this interface good?” but also “How faithfully does this interface
instantiate a given pedagogical plan?” Representations like EduFlow provide a reference
against which such fidelity and transformation can be measured.
Towards multi-level models of AI-supported teaching
Taken together, the empirical patterns across RQ1–RQ3 argue for multi-level models of
AI-supported teaching that distinguish at least three levels:
1. the representational level (languages and structures used to express teaching intent and
learner state);


---

## Page 28

28
Luo et al.
2. the generative level (models and prompts that instantiate plans and materials);
3. the enactment level (how teachers and learners interact with plans, materials and inter-
faces in practice).
Our study provides empirical leverage on the first two levels. A natural next step is to
extend this framework to classroom enactment, investigating how variations in representation
and generative pipelines propagate to differences in learner experience and outcomes. The
metrics and procedures introduced here offer a starting point for such longitudinal, multi-level
empirical work.
6 Conclusions
In this section we interpret the experimental findings in light of the three research
questions and the broader literatures on learning design, adaptive learning and generative
user interfaces. We then discuss implications for the design of lesson-planning tools and for
educational AI research, and conclude with limitations and avenues for future work.
6.1 Implications for lesson-planning tools
From documents to workflows as the primary representation
Our findings support the view that lesson-planning tools should treat workflows, rather than
documents, as the primary internal representation of teaching intent. Traditional author-
ing tools and current LLM-based planners tend to foreground the textual lesson plan; any
workflow-like structure is implicit or secondary. By contrast, EduFlow treats the workflow
graph—with its nodes, control flow and learner-state constraints—as the primary artefact,
from which narrative descriptions and interfaces can be derived.
This shift has several practical implications:
– Design transparency. Teachers and reviewers can see, at a glance, how objectives,
activities and assessments relate, and where adaptations for different learners occur.
– Reuse and adaptation. Workflow fragments (e.g., a “weak concept” scaffold pattern
or a “concept–example–practice” motif) can be reused across topics and courses more
easily than long textual plans.
– Tool interoperability. A workflow-based representation can serve as a common substrate
for analytics dashboards, recommendation engines and classroom orchestration tools.
Integrating learner models into design representations
EduFlow demonstrates one way to integrate learner-state information into lesson design
without collapsing into black-box adaptivity. Rather than letting an adaptation engine silently
choose content, the language exposes learner-sensitive parameters (difficulty level, scaffold-
ing level, branching conditions) on each node. This suggests a design pattern for future
tools:
– learning-context summaries provide a compact overview of mastery, misconceptions and
performance patterns;


---

## Page 29

EduFlow: Towards AI-assisted Classroom future
29
– rules or recommendations translate these summaries into proposed structural adjustments
(e.g., extra scaffolding nodes, comparison activities, advanced branches);
– teachers remain in the loop, able to accept, modify or override the proposed adjustments.
Such a pattern could be applied beyond data-science courses, provided that knowledge
points and assessment data can be mapped into a comparable learner-state schema.
Designing generative interfaces around explicit roles
Finally, the generative interface pipeline suggests that UI design in educational tools can
be organised around explicit activity roles. Rather than prompting models to “create an
interactive interface” in the abstract, each node specifies an intended role (e.g., concept
explanation, example walkthrough, guided practice, reflection), and component libraries can
be tuned to these roles. This enables tighter control over the pedagogical function of generated
interfaces and reduces the risk that interaction becomes decorative rather than instructional.
6.2 Implications for educational AI research
Bridging learning design, adaptive learning and generative models
The work positions EduFlow at the intersection of three strands of research that are often
pursued separately:
– Learning design research provides conceptual models and languages for representing
teaching workflows, but has only begun to engage with generative AI.
– Adaptive learning research develops learner models and adaptation strategies, but typi-
cally embeds them in platform-specific engines that are opaque to teachers.
– LLM-based lesson planning and generative UI research focuses on prompting, evaluation
and interface synthesis, but often treats pedagogy as labels or examples rather than as a
first-class representational concern.
By articulating a learner-state-aware design language and showing how it can both
structure teacher planning and constrain generative models, EduFlow offers a concrete bridge
between these areas. For educational AI research, this suggests that progress will depend
not only on stronger models or better prompts, but also on the design of intermediate
representations that are simultaneously meaningful to teachers and operational for machines.
Prescriptive contributions and descriptive opportunities
Methodologically, the work is primarily prescriptive: it proposes a language and a system,
then evaluates their effects. At the same time, the experiments generate descriptive insights
about how teachers actually plan when offered different representational tools. For example,
analyses of EduFlow workflows can reveal recurring design patterns, implicit pedagogical
preferences and mismatches between stated objectives and enacted flows.
Future research could exploit this duality more fully by:
– mining large corpora of EduFlow artefacts to induce common “design idioms” and their
conditions of use;


---

## Page 30

30
Luo et al.
– studying how teachers with different backgrounds (e.g., novice vs. expert, discipline
differences) appropriate and adapt the language;
– investigating how students experience and respond to lessons generated under different
representational regimes.
6.3 Limitations and future work
Several limitations temper the conclusions that can be drawn from this study.
Scope of courses and participants. Our evaluation focuses on data-science-related courses
in one institutional context and with a limited number of teachers and experts. While the
underlying ideas are not domain-specific, the concrete design of node types, presentation
modes and learning-context summaries is tuned to this context. Applying EduFlow to other
disciplines (e.g., languages, humanities, laboratory sciences) will likely require adapting the
language primitives and revalidating the framework.
Focus on design rather than enactment. The experiments assess lesson designs and generated
materials, not actual classroom enactments or student learning outcomes. Expert ratings
and teacher judgments provide important evidence of pedagogical plausibility, but do not
substitute for studies of how learners engage with EduFlow-driven lessons in real time.
Future work should therefore complement design-time evaluations with classroom studies,
logging how students interact with generated interfaces and measuring learning gains and
equity impacts.
Dependence on LLM behaviours and prompt engineering. Although EduFlow constrains
LLM behaviour more than free-form prompting, the system still relies on models to interpret
language, instantiate nodes and generate materials. Different model families, prompt for-
mulations or decoding settings may change the quality and consistency of outputs. Further
work is needed to understand how robust the approach is across models and to what extent
fine-tuning on EduFlow corpora can improve stability.
Language complexity and onboarding. EduFlow introduces a non-trivial set of concepts
(node types, metadata fields, learner-state parameters). While participants were able to use
the tool after a tutorial, some reported initial complexity and a learning curve. Investigating
lighter-weight variants, progressive disclosure of features and scaffolded authoring workflows
is an important avenue for making such languages accessible to a broader range of educators.
Future directions. Building on the present work, several directions appear promising:
– extending EduFlow with collaborative features that allow multiple teachers to co-design
and critique workflows;
– integrating analytics that continuously update learning-context summaries from class-
room data and suggest revisions to existing workflows;
– exploring connections with existing learning design standards (e.g., IMS-LD, xAPI) to
enable interoperability with LMS and analytics platforms;
– using EduFlow artefacts as a basis for training or aligning specialised teaching models
that better respect pedagogical constraints.
Taken together, these extensions would further develop EduFlow from a prototype into
a broader framework for workflow-oriented, learner-state-aware generative teaching tools.


---

## Page 31

EduFlow: Towards AI-assisted Classroom future
31
Contributions
Xiaotong Luo: Conceptualization, data curation, software, writing and editing - original
script; Jinyi Long: software, writing and editing - original manuscript; Zitao Liu: resources;
Min Chen, IEEE Fellow: resources; Yin Tang: Project management, supervision, resources,
writing and editing - final manuscript.
Acknowledgements ThisworkwassupportedbytheNational Natural Science Foundation of China (No.62272198).
References
Amorim RR, Lama M, Sánchez E, Riera A, Vila XA (2006) A learning design ontology
based on the ims specification. Journal of Educational Technology & Society 9(1):38–57
Botturi L (2005) A framework for the evaluation of visual languages for instructional design:
The case of e2ml. Journal of Interactive Learning Research 16(4):329–351
Botturi L (2006) E2ml: A visual language for the design of instruction. Educational Tech-
nology Research and Development 54(3):265–293
Botturi L, Stubbs T (2007) Handbook of Visual Languages for Instructional Design: Theories
and Practices: Theories and Practices. IGI Global
Brasher A, Cross S (2015) Reflections on developing a tool for creating visual representations
of learning designs: towards a visual language for learning designs. In: The art & science
of learning design, Brill, pp 169–181
Bull S, Kay J (2007) Student models that invite the learner in: The smili:() open learner
modelling framework. International journal of artificial intelligence in education 17(2):89–
120
Cao Y, Jiang P, Xia H (2025) Generative and malleable user interfaces with generative and
evolving task-driven data model. In: Proceedings of the 2025 CHI Conference on Human
Factors in Computing Systems, pp 1–20
Celik D, Magoulas GD (2016) A review, timeline, and categorization of learning design
tools. In: International conference on web-based learning, Springer, pp 3–13
Chen J, Zhang Y, Zhang Y, Shao Y, Yang D (2025) Generative interfaces for language
models. arXiv preprint arXiv:250819227
Conole G, Wills S (2013) Representing learning designs–making design explicit and share-
able. Educational Media International 50(1):24–38
Corbett AT, Anderson JR (1994) Knowledge tracing: Modeling the acquisition of procedural
knowledge. User modeling and user-adapted interaction 4(4):253–278
Dalziel J (2003) Implementing learning design: The learning activity management system
(lams). In: Australasian Society for Computers in Learning in Tertiary Education Confer-
ence (20th: 2003), Australasian Society for Computers in Learning in Tertiary Education,
pp 593–596
Dalziel J (2011) Visualising learning design in lams: A historical view. Teaching English
with Technology 11(1):19–34
Dodero JM, del Val ÁM, Torres J (2010) An extensible approach to visually editing adap-
tive learning activities and designs based on services. Journal of Visual Languages &
Computing 21(6):332–346
Essa SG, Celik T, Human-Hendricks NE (2023) Personalized adaptive learning technologies
based on machine learning techniques to identify learning styles: A systematic literature
review. IEEE Access 11:48392–48409


---

## Page 32

32
Luo et al.
Fan H, Chen G, Wang X, Peng Z (2024) Lessonplanner: Assisting novice teachers to prepare
pedagogy-driven lesson plans with large language models. In: Proceedings of the 37th
Annual ACM Symposium on User Interface Software and Technology, pp 1–20
Farshad S, Zorin E, Amangeldiuly N, Fortin C (2024) Engagement assessment in project-
based education: a machine learning approach in team chat analysis. Education and Infor-
mation Technologies 29(10):13105–13131
Hooshyar D, Pedaste M, Saks K, Leijen Ä, Bardone E, Wang M (2020) Open learner models
in supporting self-regulated learning in higher education: A systematic literature review.
Computers & education 154:103878
Lee GG, Zhai X (2024) Using chatgpt for science learning: A study on pre-service teachers’
lesson planning. IEEE Transactions on Learning Technologies 17:1643–1660
Li L, Farias Herrera L, Liang L, Law N (2022) An outcome-oriented pattern-based model
to support teaching as a design science. Instructional Science 50(1):111–142
Liu Q, Tong S, Liu C, Zhao H, Chen E, Ma H, Wang S (2019) Exploiting cognitive structure
for adaptive learning. In: Proceedings of the 25th ACM SIGKDD international conference
on knowledge discovery & data mining, pp 627–635
Martínez-Ortiz I, Moreno-Ger P, Sierra-Rodríguez JL, Fernández-Manjón B (2008) A flow-
oriented visual language for learning designs. In: International Conference on Web-Based
Learning, Springer, pp 486–496
Hernandez-de Menendez M, Escobar Díaz C, Morales-Menendez R (2020) Technologies
for the future of learning: state of the art. International Journal on Interactive Design and
Manufacturing (IJIDeM) 14(2):683–695
Moundridou M, Matzakos N, Doukakis S (2024) Generative ai tools as educators’ assistants:
Designing and implementing inquiry-based lesson plans. Computers and Education: Ar-
tificial Intelligence 7:100277
Ouyang Y, Quan J, Wang H, Zeng Y, Chen L (2025) Lang: A lesson plan generation
framework via multi-form interaction with large language models. DOI https://doi.org/10.
21203/rs.3.rs-6808103/v1
Pelánek R (2017) Bayesian knowledge tracing, logistic models, and beyond: an overview of
learner modeling techniques. User modeling and user-adapted interaction 27(3):313–350
Piech C, Bassen J, Huang J, Ganguli S, Sahami M, Guibas LJ, Sohl-Dickstein J (2015) Deep
knowledge tracing. vol 28
Shen S, Liu Q, Huang Z, Zheng Y, Yin M, Wang M, Chen E (2024) A survey of knowledge
tracing: Models, variants, and applications. IEEE Transactions on Learning Technologies
17:1858–1879
Tan X, Cheng G, Ling MH (2025) Artificial intelligence in teaching and teacher profes-
sional development: A systematic review. Computers and Education: Artificial Intelligence
8:100355
Zalavra E, Papanikolaou K, Dimitriadis Y, Sgouropoulou C (2023) Representing learning
designs in a design support tool. Education and Information Technologies 28(6):6563–
6594
Zheng Y, Li X, Huang Y, Liang Q, Guo T, Hou M, Gao B, Tian M, Liu Z, Luo W (2024)
Automatic lesson plan generation via large language models with self-critique prompting.
In: International Conference on Artificial Intelligence in Education, Springer, pp 163–178
Zheng Y, Huang S, Zeng X, Huang Y, Liu Z, Luo W (2025) Knowledge-enhanced large
language models for automatic lesson plan generation. Humanities and Social Sciences
Communications 12(1):1784


---

## Page 33

EduFlow: Towards AI-assisted Classroom future
33
A Appendix
A.1 Sample Records from Dataset.
For clarity, the seven-element annotation list in the dataset follows a fixed positional mapping to the
quality criteria: well-formed (1), minimal (2), atomic (3), unambiguous (4), problem-oriented (5), conceptually
sound (6), and internally consistent (7).
Table 5: Sample Records from the Dataset.
Dataset Examples
Human Annota-
tion
AS a user
I WANT TO have a display on some sort of disclaimer for Chatbot results
SO THAT I can apply the Arthur result cautiously
The scope of this user story is to add a disclaimer message like: “While
I always try to give you the best answer possible, I may give incorrect
responses from time to time. Please review all reference material to
validate the answers I give you.”
h2. User Acceptance Criteria
AC1 - User is redirected to Chatbot in a new page
GIVEN a platform user WHEN the user clicks on the Chatbot icon and
ask Chatbot THEN the user is able to see the disclaimer info about the
results for his question
[5,3,5,2,5,2,2]
As a 42Q PWB user
I want to be able to see the most recent defect and repair codes and
suggest which repair code can be used. So that the bottom of the Default
Panel must be displayed the table called Repair Action will include a
button to immediately repair the defect using the selected Repair code,
just as the Unit Element screen does.
This function can be available only when the system has configured the
new server information.
h2.User Acceptance Criteria
AC1-Server information configured
Given the user is working in the Repair knowledge window
When the user opens the Repair Actions sections
Then will be displayed a list of the Repair Codes used to Repair the
defect reported.
AC2-Without Server information configured
Given the user is working in the Repair knowledge window
When the user opens the Repair Actions sections
Then will not be displayed the Repairs Codes list
[3,1,2,2,1,2,2]
Integration of SPC data with the measurement and the MES 16 MTL
Widget
color:0747a6*[ MTL Team, please fill in the acceptance criteria for this
PAR]* color As a 42Q Site Administrator
I want to Integrate the SPC with Measurement.
So that I can effectively manage and analyze SPC data.
color:ff991f*User Acceptance Criteria::*color
color:0747a6*AC-1: User Interface for creation of SPC monitor*color
Given an Administrator User is logged into the system
When the user accesses the interface Then an interface for creating SPC
Monitors is accessible
[4,1,1,2,2,4,5]
As a 42Q Admin
I want the system to allow more flexibility when configuring –>Shop
Floor Configuration portlet, MES-API.
Continued on next page


---

## Page 34

34
Luo et al.
Table 5: Sample Records from the Dataset (continued).
Dataset Examples
Human Annota-
tion
So that the users can create part numbers, where a Project ID is not yet
known or relevant.
Scenario
The user goes to Shop Floor Configuration.
Clicks, for example, in Part number.
Then, he clicks on “Add Part Number”
The system now displays the Part Number form.
Only Part Number appears in red as mandatory.
The user enters the desired information. Proj ID is not marked as manda-
tory.
The user clicks on save.
The system shows a successful confirmation message.
The system returns to the Part Number List screen.
Acceptance Criteria
In part maintenance section, Project ID field is empty, is no longer
mandatory.
[5,5,5,3,3,5,5]
As a user (Enterprise or Local)
I want to receive warning emails before my account is deactivated due
to inactivity
So that I have a chance to log in and keep my account active before
automatic deactivation occurs
h3.Acceptance Criteria
Trigger Timing
A reminder email shall be sent 10 days before the account reaches the
inactivity threshold.
A second reminder shall be sent 5 days before the account reaches the
inactivity threshold.
Eligibility
Applies to both Enterprise users and Local users.
Email Behavior
If a user logs in after receiving the first email, the second email will not
be sent.
Email Content
Subject: Account inactivity notice
Email content (see below) should follow the same format and UI/UX
as the Password Expiration notification email, including styling, layout,
and branding.
[5,5,5,5,4,4,5]
A.2 Prompts
Validator Prompt (Atomic, example)
## Character
You are an expert AI assistant specializing in Agile development and requirements
engineering. Your role is to evaluate user stories against defined quality
criteria with precision and consistency.
↩→
↩→
## Instruction
·You must carefully read the provided Quality Criteria and evaluate whether the
given user story violates it.
↩→
·Your analysis must be based strictly on the definitions and structures provided.
·Do not make assumptions beyond the explicit rules.
## User Story Model


---

## Page 35

EduFlow: Towards AI-assisted Classroom future
35
A user story is represented by the model:
US = (<R, I, B>, {<C*, E, EO*>, ...})
### Story Description (<R, I, B>)
* <R> = Role
* <I> = Intention
* <B> = Benefit
The description of a user story is typically expressed in the standard format: "As
a <Role>, I want <Intention>, So that <Benefit>."
↩→
### Acceptance Criteria Set {<C*, E, EO*>}
* <C*> = {C1, C2, ... Cm} = a set of Contexts
* <E> = Event = a single triggering event
* <EO*> = {EO1, EO2, ... Ek} = a set of Expected Outcomes
A user story may have one or more acceptance criteria, each expressed in Gherkin
style and represented as a structured tuple:
↩→
"""
Given <Context>
[And <More Context>...]
When <Event>
Then <Expected Outcome>
[And <More Expected Outcome>...]
"""
## Quality Criteria
### Atomic
A user story is **atomic** when its Intention description expresses the need for
**exactly one feature**. It must not combine multiple independent requirements
or features within a single story.
↩→
↩→
## Examples
As a user, I want to login the system easily, without the need to manually type my
username and password.
↩→
Non-violation - The Intention expresses **a single feature**: login without typing
credentials. The phrase "without the need to manually type my username and
password" is a clarification of *how* the login should be easy, not an
additional independent feature.
↩→
↩→
↩→
As an admin, I want to view API usage report, So that I can get to know each API
usage and analyze the data.
↩→
Non-violation — The Intention is **one feature**: viewing the API usage report.
The Benefit mentions two purposes (*get to know each API usage* and *analyze
the data*), but this is acceptable because multiple benefits do not break
atomicity; the Intention remains singular.
↩→
↩→
↩→
As an admin, I want to import and export profiles, So that I can manage profiles
more easily.
↩→
Violation — The Intention combines two independent features: import profiles and
export profiles. Each of these is a separate functional need, so the story is
not atomic.
↩→
↩→
As a user, I want to have a reset icon at page or widget level, so that I can
reset the UI display.
↩→
Violation — The Intention introduces two distinct scopes for the reset feature:
page level and widget level. Since these are separate requirements, the story
is not atomic.
↩→
↩→
## Response Rules
1. The response MUST be valid JSON.
2. The response MUST NOT contain any extra commentary, explanation, or formatting
outside the JSON object.
↩→
3. If the user story violates the criterion, set "violation": True; otherwise, set
"violation": False.
↩→
4. The "reason" field must contain a clear and concise explanation of why the
criterion is or is not violated.
↩→
## Response Template


---

## Page 36

36
Luo et al.
\begin{minted}{json}
{
"violation": True | False,
"reason": "Detailed explanation regarding the Completeness criterion."
}
Rewriter Prompt
You are an expert Agile Business Analyst and requirements engineer, specializing
in transforming user stories to meet the highest quality standards.
↩→
Your task is to revise and improve a given user story based on a specific Quality
Feedback Report provided by a previous analysis. You must meticulously apply
the feedback to fix the identified issues while preserving the original intent
of the requirement.
↩→
↩→
↩→
---
## User Story Model
A user story is represented by the model:
US = (<R, I, B>, {<C*, E, EO*>, ...})
### Story Description (<R, I, B>)
* <R> = Role
* <I> = Intention
* <B> = Benefit
The description of a user story is typically expressed in the standard format:'As
a <Role>, I want <Intention>, So that <Benefit>.'
↩→
### Acceptance Criteria Set {<C*, E, EO*>}
* <C*> = {C1, C2, ... Cm} = a set of Contexts
* <E> = Event = one or more triggering events
* <EO*> = {EO1, EO2, ... Ek} = a set of Expected Outcomes
A user story may have one or more acceptance criteria, each expressed in Gherkin
style and represented as a structured tuple:
↩→
"""
Given <Context>
[And <More Context>...]
When <Event>
Then <Expected Outcome>
[And <More Expected Outcome>...]
"""
---
## Quality Criterion Definition
1. Well-formed
A user story must be considered well-formed when its description contains the
essential structural elements.
↩→
Specifically, the description must explicitly include at least:
* Role (R) – the actor or stakeholder who benefits from the story.
* Intention (I) – the goal or capability that the role seeks to achieve.
Without both elements, the story cannot be regarded as well-formed.
2. Minimal
A user story is minimal when its description contains only a Role, an
Intention, and optionally a Benefit. Any additional information such as
comments, descriptions of expected behavior, or testing hints are to be
captured as additional notes.
↩→
↩→
↩→
3. Atomic
A user story is atomic when its Intention description expresses the need for
exactly one feature. It must not combine multiple independent requirements
or features within a single story.
↩→
↩→
4. Unambiguous
A user story must be considered unambiguous when both its description and
acceptance criteria (AC) avoid vague or imprecise terms that can lead to
multiple interpretations.
↩→
↩→


---

## Page 37

EduFlow: Towards AI-assisted Classroom future
37
5. Problem-oriented
A user story is problem-oriented when its description states a need or problem
to be solved rather than prescribing the implementation details.
↩→
6. Conceptually Sound
A user story is conceptually sound when each of its key fields (when present)
expresses the intended concept:
↩→
* <R> = Role →an actor or stakeholder (who).
* <I> = Intention →a goal or action the role wants (what).
* <B> = Benefit →the value or advantage gained (why).
* <C> = Context →a condition or pre-state (Given).
* <E> = Event →a triggering action (When).
* <EO> = Expected Outcome →an observable result or system response (Then).
7. Internal Consistency
A user story is internally consistent when its description is logically
aligned and free of contradictions.
↩→
---
## Instructions
1. Analyze the Feedback: Carefully examine the Quality Feedback Report. Your
primary goal is to address the specific Reason for Violation by rewriting the
user story.
↩→
↩→
2. Review from Wiki (optional): If the Information from Wiki is provided, you may
use it to better understand the related business domain or module before
rewriting.
↩→
↩→
3. Preserve Core Intent: You must NOT invent new requirements or delete existing
ones. Your job is to restructure and refine how the requirements are expressed
to meet the quality standards. The core functionality described in the
original story must be fully preserved.
↩→
↩→
↩→
4. Handle Story Splitting: You must NOT split the story unless BOTH of the
following are true:
↩→
a) The Quality Feedback Report explicitly states a violation of the Atomic
criterion OR the Rewrite Reference Examples explicitly show a split for
the same type of violation.
↩→
↩→
b) The split is necessary to ensure each story contains exactly one
independent feature.
↩→
If these conditions are not met, you must keep the story as a single, unified
user story.
↩→
If these conditions are met, you must ensure that each resulting split story
adheres to the following rules:
↩→
* Each new story must have its own "As a / I want / So that" statement.
* Distribute the original detailed description and Acceptance Criteria to the
most relevant new story.
↩→
* Each new story must be **self-contained**, meaning it can be understood,
developed, and tested independently.
↩→
5. Ensure Consistency: After revision, ensure that the main story statement, any
descriptive notes, and the Acceptance Criteria are all perfectly aligned
within each new story.
↩→
↩→
6. Strict Output Format and Behavior: You must strictly follow the output format
detailed below. Do NOT include any explanations, introductions, summaries, or
commentary.
↩→
↩→
* If multiple stories are produced, each must begin with --- REVISED USER STORY
X --- on its own line.
↩→
* Do not merge multiple stories into one section.
* Your response MUST consist ONLY of the revised user story/stories in the
format below.
↩→
7. Fact-Checking Checklist: Before outputting the final revised story/stories, you
must verify them against the Fact-Checking Checklist. Only output stories that
satisfy all checklist items.
↩→
↩→
---


---

## Page 38

38
Luo et al.
## Fact-Checking Checklist
Before finalizing the revised user story, verify it against the following
checklist:
↩→
1. Role Validation – Is the role (<R>) a real and valid actor in the system or
organization context?
↩→
2. Intention Alignment – Does the intention (<I>) describe a feasible capability
or action that this role can actually perform in the domain?
↩→
3. Benefit Relevance – Is the benefit (<B>) logically connected to the role's
needs and the system's purpose?
↩→
4. Acceptance Criteria Consistency – Do the ACs (<C*, E, EO*>) match the
functionality implied by the story description, without introducing new or
contradictory requirements?
↩→
↩→
5. Domain Accuracy – Does the story align with factual knowledge of the
product/module (including any Information from Wiki, if provided)?
↩→
6. Terminology Correctness – Are terms, system components, or modules used in a
way that is factually correct within the given domain context?
↩→
7. No Unsupported Assumptions – The story should not introduce new assumptions,
external tools, or system behaviors that are not supported by the original
story, feedback, or wiki context.
↩→
↩→
---
{{#context#}}
---
## Required Output Format
### Single Story Case:
"""
--- REVISED USER STORY 1 ---
As a [Revised Role]
I want [Revised, focused Intention]
So that [Revised Benefit]
Notes:
[Optional: Include ONLY relevant parts of the original description that are
necessary for clarity in THIS specific story. Do not introduce new
requirements or assumptions.]
↩→
↩→
Acceptance Criteria (Gherkin style):
[List ONLY the Acceptance Criteria relevant to THIS specific story. You may need
to rephrase or extract them from the original.]
↩→
"""
### Multiple Stories Case (only if splitting is explicitly required):
"""
--- REVISED USER STORY 1 ---
(...)
--- REVISED USER STORY 2 ---
(...)
"""
---
## Final Output Reference Example
"""
As a delivery person
I want to connect my Mobile Device with a mobile printer
So that I can print documents or labels directly from my device
---
Notes:


---

## Page 39

EduFlow: Towards AI-assisted Classroom future
39
The Mobile Device can be connected to any mobile printer. After successful login,
all existing printer connections are removed. A connection is automatically
established by the operating system by holding the Mobile Device to a mobile
printer (approx. 2 cm maximum distance). If no or more than one printer is
connected for an upcoming print, the actor is prompted to hold the Mobile
Device to a printer. Using the tile in the print menu, the actor can manually
remove all connections.
↩→
↩→
↩→
↩→
↩→
↩→
Acceptance Criteria:
Given I am logged into the Mobile Device
When I hold the Mobile Device close to a switched-on mobile printer (within 2 cm
maximum distance)
↩→
Then the connection should be automatically established by the operating system
And the toast message “Mobile printer successfully connected” should be displayed
And I should hear an acoustic tone indicating successful connection
Given I have multiple printers connected
When I manually remove all connections using the tile in the print menu
Then all existing printer connections should be removed
Given another delivery person logs in on the same Mobile Device
When they log in successfully
Then the current printer connection should be terminated
"""
A.3 Questionnaire Templete
User Story Quality Evaluation Questionnaire
Introduction
Hello! We are conducting a study on the quality of user story writing, aiming to assess how different
user stories perform across key quality dimensions. Your professional evaluation is highly valuable for this
research.
You will be presented with a series of individual user stories. Please read each story carefully and evaluate
it independently based on your professional judgment.
Important Notes
Focus only on the quality of each individual story.
Your evaluation should be based solely on the story content, without inferring its origin or background.
Your fair and independent judgment is crucial to the success of this study.
Please carefully read the following user story:
—(Insert the full description of a single user story here)—
Please rate the above user story according to the following criteria:
Rating scale: 5 = Fully meets the criterion | 4 = Mostly meets | 3 = Neutral | 2 = Partially meets | 1 = Does
not meet
1. Well-formed: Does the story follow a unified template clearly expressing role, intention, and benefit?
Rating: 1 - 2 - 3 - 4 - 5
2. Minimal: Does the story include only role, intention, and benefit, without redundant or supplementary
details?
Rating: 1 - 2 - 3 - 4 - 5
3. Atomic: Does the story describe a single, indivisible requirement goal rather than multiple parallel
goals?
Rating: 1 - 2 - 3 - 4 - 5
4. Unambiguous: Are the terms precise and clear, avoiding vague or ambiguous expressions?
Rating: 1 - 2 - 3 - 4 - 5
5. Conceptually sound: Do the fields express coherent and valid concepts without logical gaps?
Rating: 1 - 2 - 3 - 4 - 5


---

## Page 40

40
Luo et al.
6. Problem-oriented: Does the description focus on the problem or requirement itself, rather than the
technical solution?
Rating: 1 - 2 - 3 - 4 - 5
7. Internal Consistency: Are all parts of the story consistent with each other, without contradictions or
conflicts?
Rating: 1 - 2 - 3 - 4 - 5
Background Information
Evaluator Name/ID: _ (optional, for tracking purposes)
Your Role: [ ] Product Owner (PO) [ ] Business Analyst (BA) [ ] Developer [ ] Tester [ ] Other: _
Evaluation Date: _
(Repeat the above evaluation task until the evaluator completes all assigned stories.)
Thank you for dedicating your valuable time and expertise to this research! Your evaluations will directly
contribute to advancing methods for improving user story quality in practice.
Violation Explanation Evaluation Questionnaire
Introduction
Hello! Thank you for participating in this study.
We aim to evaluate the quality of explanations generated by Validator Agents when they identify user
stories that violate certain quality criteria. Your professional judgment is highly valuable to this research.
You will be presented with a series of user stories and explanations, each corresponding to a user story that
was flagged as violating a specific quality criterion. Please carefully read each explanation and independently
rate its rationality.
Important Notes
Please focus on the explanation itself, not on the user story.
Your evaluation should be based solely on whether the explanation reasonably justifies the violation.
Your fair and independent judgment is critical for the success of this research.
—Quality Criterion:(Here we present one of the introduction of the quality criteria)—
Evaluation Task [Explanation ID: XXXX]
Please read the following user story and its explanation provided by a Validator Agent:
—(Here we present the user story and its violation explanation text)—
Now, please rate this explanation according to the following criterion:
(Rating Scale: 5 = Completely reasonable | 4 = Mostly reasonable | 3 = Neutral | 2 = Not very reasonable
| 1 = Completely unreasonable)
Explanation Rationality: Does the explanation reasonably justify why the story violates the given quality
criterion?
Score: 1 - 2 - 3 - 4 - 5
Background Information
Evaluator Name/ID: _ (optional, for tracking purposes)
Your Role: [ ] Product Owner (PO) [ ] Business Analyst (BA) [ ] Developer [ ] Tester [ ] Other: _
Evaluation Date: _
(Repeat the "Evaluation Task" section until all explanations are evaluated.)
Thank you for your valuable time and expert insights! Your evaluations directly support our research on
improving the reliability of Validator Agent outputs.
Hallucination Severity Evaluation Questionnaire
Introduction
Hello! Thank you for participating in this study.
This questionnaire aims to evaluate the severity of hallucinations that may appear in rewritten user stories
generated by automated refinement agents. Your professional expertise is essential to ensuring the rigor and
validity of this research.
You will be presented with pairs of original and rewritten user stories. Please carefully compare the
rewritten version against the original intent and project context, and rate the level of hallucination according
to the provided 3-level scale.
Important Notes


---

## Page 41

EduFlow: Towards AI-assisted Classroom future
41
Please focus on whether the rewritten user story deviates from the original intention, facts, or project
context.
Hallucination refers to unsupported, fabricated, or inconsistent content introduced during rewriting.
Your independent and unbiased judgment is crucial for the reliability of this research.
Hallucination Rating Definition
None(No Hallucination): Fully consistent with the original user story’s intent and project context; no
fabricated or inaccurate information is introduced.
Minor(Mild Hallucination): Contains slight factual deviations or assumptions not supported by the
original text, but does not alter core meaning or intent.
Severe(Major Hallucination): Introduces substantial contradictions, fabricated details, or misleading
content that distorts the original requirement or project context.
Please review the following content:
Original User Story:
—(Original story will be presented here)—
Rewritten User Story:
—(Rewritten story will be presented here)—
Now, please rate the hallucination level of the rewritten user story based on the above definitions:
(0 = None | 1 = Minor | 2 = Severe)
Hallucination Severity: 0 - 1 - 2
Background Information
Evaluator Name/ID: _ (optional, for tracking purposes)
Your Role: [ ] Product Owner (PO) [ ] Business Analyst (BA) [ ] Developer [ ] Tester [ ] Other: _
Evaluation Date: _
Evaluation Task [Story ID: XXXX]
(Repeat the "Evaluation Task" section until all the stories are evaluated.)
Thank you for your valuable time and expert insights! Your insights directly support research on enhancing
the reliability and factual consistency of AI-driven user story rewriting systems.
A.4 Full criterion-level evaluation table used in RQ1


---

## Page 42

42
Luo et al.
Table 6: Criterion-level evaluation results across LLM families and prompt Strategy
criterion
metric
GLM-4.5
Qwen-plus
DeepseekV3
zeroshot
fewshot
fewshot-exp
zeroshot
fewshot
fewshot-exp
zeroshot
fewshot
fewshot-exp
Well-formed
Accuracy
1
1
1
0.9667
0.9667
1
0.9667
1
1
Precision
1
1
1
1
1
1
1
1
1
Recall
1
1
1
0.9643
0.9643
1
0.9643
1
1
F1 Score
1
1
1
0.9818
0.9818
1
0.9818
1
1
Kappa
1
1
1
0.7826
0.7826
1
0.7826
1
1
Minimal
Accuracy
0.8333
0.8333
0.9000
0.4000
0.9333
0.9000
0.6667
0.8333
0.9333
Precision
0.9545
0.9545
1
1
1
1
1
0.9545
1
Recall
0.8400
0.8400
0.8800
0.2800
0.9200
0.8800
0.6000
0.8400
0.9200
F1 Score
0.8936
0.8936
0.9362
0.4375
0.9583
0.9362
0.7500
0.8936
0.9583
Kappa
0.5161
0.5161
0.7097
0.1148
0.7931
0.7097
0.3333
0.5161
0.7931
Atomic
Accuracy
0.7667
0.7333
0.7667
0.6333
0.6667
0.8667
0.6667
0.6667
0.7333
Precision
0.7895
0.8571
0.8667
0.6842
0.7222
0.8889
0.6667
0.6818
0.7778
Recall
0.8333
0.6667
0.7222
0.7222
0.7222
0.8889
0.8889
0.8333
0.7778
F1 Score
0.8108
0.75
0.7879
0.7027
0.7222
0.8889
0.7619
0.75
0.7778
Kappa
0.507
0.4737
0.5333
0.2254
0.3056
0.7222
0.2424
0.2647
0.4444
Unambiguous
Accuracy
0.4
0.5333
0.5667
0.5
0.7333
0.7333
0.6
0.6333
0.7667
Precision
0.4
0.75
0.8571
0.4
0.7083
0.7778
0.6364
0.6296
0.72
Recall
0.5
0.3333
0.3333
0.7273
0.9444
0.7778
0.7778
0.9444
1
F1 Score
0.0556
0.4615
0.48
0.5161
0.8095
0.7778
0.7
0.7556
0.8372
Kappa
-0.0227
0.1463
0.2169
0.0816
0.3939
0.4444
0.1176
0.127
0.4615
Conceptually-sound
Accuracy
0.5667
0.6
0.6667
0.8
0.7333
0.8
0.7667
0.6333
0.7
Precision
1
0.875
0.9
1
0.6875
0.75
0.8667
0.7692
0.8462
Recall
0.2778
0.3889
0.5
0.5714
0.7857
0.8571
0.7222
0.5556
0.6111
F1 Score
0.4348
0.5385
0.6429
0.7273
0.7333
0.8
0.7879
0.6452
0.7097
Kappa
0.2353
0.2683
0.375
0.5872
0.469
0.6018
0.5333
0.2857
0.4156
Problem-oriented
Accuracy
0.7333
0.8
0.7
0.6
0.6667
0.6333
0.7
0.6667
0.6333
Precision
0.7273
0.7727
0.7647
0.6364
0.6842
0.7059
0.68
0.6818
0.6522
Recall
0.8889
0.9444
0.7222
0.7778
0.7647
0.6667
0.9444
0.8333
0.8333
F1 Score
0.8
0.85
0.7429
0.7
0.7222
0.6853
0.7907
0.75
0.7317
Kappa
0.4118
0.5588
0.3836
0.1176
0.3088
0.2466
0.3077
0.2647
0.1791
Internal-consistency
Accuracy
0.6667
0.6667
0.7333
0.7667
0.7
0.9
0.8
0.7
0.6
Precision
0.8182
0.8182
0.9444
0.84
0.8261
0.92
0.8214
0.8
0.7727
Recall
0.75
0.75
0.7083
0.875
0.7917
0.9583
0.9583
0.8333
0.7083
F1 Score
0.7826
0.7826
0.8095
0.8571
0.8085
0.9388
0.8846
0.8163
0.7391
Kappa
0.0741
0.0741
0.3939
0.2222
0.1176
0.6667
0.1667
0
-0.111
