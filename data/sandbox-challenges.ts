// ─── Shared base ─────────────────────────────────────────────────────────────

export type ChallengeDomain = 'DSA' | 'AI/ML'
export type ChallengeDifficulty = 'Easy' | 'Medium' | 'Hard'

type BaseChallenge = {
  id: string
  slug: string
  title: string
  domain: ChallengeDomain
  difficulty: ChallengeDifficulty
  estimatedMinutes: number
  summary: string
  input: string
  expectedOutput: string
  guide: {
    explanation: string
    expectedAfterSolve: string
    considerations: string[]
  }
}

// ─── Workflow Builder (drag-and-drop node sequencing) ─────────────────────────

export type WorkflowNode = {
  id: string
  label: string
  hint: string
}

export type WorkflowBuilderChallenge = BaseChallenge & {
  interactionType: 'workflow-builder'
  nodes: WorkflowNode[]
  slots: string[]
  solution: string[]
  successMessage: string
}

// ─── Step Simulation (binary search click-through) ────────────────────────────

export type SimStep = {
  left: number
  right: number
  mid: number
  prompt: string
  correctChoice: 'left' | 'right' | 'found'
  wrongExplanation: string
}

export type StepSimulationChallenge = BaseChallenge & {
  interactionType: 'step-simulation'
  array: number[]
  target: number
  steps: SimStep[]
  successMessage: string
}

// ─── Sort Visualizer (merge sort animated bars) ───────────────────────────────

export type SortPhase = {
  label: string
  action: 'split' | 'merge'
  description: string
  arraySections: number[][]
}

export type SortVisualizerChallenge = BaseChallenge & {
  interactionType: 'sort-visualizer'
  initialArray: number[]
  phases: SortPhase[]
  successMessage: string
}

// ─── Grid Traversal (BFS grid click) ─────────────────────────────────────────

export type GridTraversalChallenge = BaseChallenge & {
  interactionType: 'grid-traversal'
  gridSize: number
  start: [number, number]
  end: [number, number]
  walls: [number, number][]
  correctOrder: [number, number][]
  successMessage: string
}

// ─── Window Slider (sliding window bar step-through) ─────────────────────────

export type WindowSliderChallenge = BaseChallenge & {
  interactionType: 'window-slider'
  array: number[]
  k: number
  maxWindowStartIndex: number
  successMessage: string
}

// ─── Grid Builder (union-find land add + color merge) ─────────────────────────

export type GridBuilderChallenge = BaseChallenge & {
  interactionType: 'grid-builder'
  gridSize: number
  positions: [number, number][]
  islandCountsAfterEach: number[]
  successMessage: string
}

// ─── Spot the Bug (click wrong step in pipeline) ──────────────────────────────

export type BugStep = {
  id: number
  code: string
  isCorrect: boolean
  explanation: string
}

export type SpotTheBugChallenge = BaseChallenge & {
  interactionType: 'spot-the-bug'
  steps: BugStep[]
  bugIndex: number
  successMessage: string
}

// ─── Parameter Slider (gradient descent LR vs loss) ──────────────────────────

export type LrOption = {
  value: number
  label: string
  lossPoints: number[]
  isOptimal: boolean
  outcomeLabel: string
}

export type ParameterSliderChallenge = BaseChallenge & {
  interactionType: 'parameter-slider'
  epochs: number[]
  lrOptions: LrOption[]
  successMessage: string
}

// ─── Matrix Builder (confusion matrix drag) ───────────────────────────────────

export type Prediction = {
  id: string
  label: string
  actual: 'P' | 'N'
  predicted: 'P' | 'N'
  bucket: 'TP' | 'FP' | 'FN' | 'TN'
}

export type MatrixBuilderChallenge = BaseChallenge & {
  interactionType: 'matrix-builder'
  predictions: Prediction[]
  successMessage: string
}

// ─── Union type ───────────────────────────────────────────────────────────────

export type SandboxChallenge =
  | WorkflowBuilderChallenge
  | StepSimulationChallenge
  | SortVisualizerChallenge
  | GridTraversalChallenge
  | WindowSliderChallenge
  | GridBuilderChallenge
  | SpotTheBugChallenge
  | ParameterSliderChallenge
  | MatrixBuilderChallenge

// ─── Difficulty badge styles ──────────────────────────────────────────────────

export const SANDBOX_DIFFICULTY_STYLES: Record<ChallengeDifficulty, string> = {
  Easy: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  Hard: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
}

// ─── Challenge data ───────────────────────────────────────────────────────────

export const SANDBOX_CHALLENGES: SandboxChallenge[] = [
  // 1. Binary Search — Step Simulation
  {
    id: 'binary-search-flow',
    slug: 'binary-search-decision-flow',
    title: 'Binary Search Decision Flow',
    domain: 'DSA',
    difficulty: 'Easy',
    estimatedMinutes: 8,
    summary: 'Guide the search by choosing which half to eliminate at each iteration.',
    input: 'nums=[2,5,8,14,19,23], target=14',
    expectedOutput: 'index=3',
    guide: {
      explanation: 'Binary search repeatedly halves the search space. At each step you compare the middle element to the target and discard the irrelevant half.',
      expectedAfterSolve: 'You should understand why binary search is O(log n) and how pointer movement eliminates half the array per iteration.',
      considerations: ['Array must be sorted before applying binary search', 'Equality check must come before the pointer shift', 'Use (left+right)//2 to avoid integer overflow'],
    },
    interactionType: 'step-simulation',
    array: [2, 5, 8, 14, 19, 23],
    target: 14,
    steps: [
      {
        left: 0, right: 5, mid: 2,
        prompt: 'mid=8, target=14. Where is 14 relative to 8?',
        correctChoice: 'right',
        wrongExplanation: '14 > 8, so the target must be in the right half. Move left pointer to mid+1.',
      },
      {
        left: 3, right: 5, mid: 4,
        prompt: 'mid=19, target=14. Where is 14 relative to 19?',
        correctChoice: 'left',
        wrongExplanation: '14 < 19, so the target must be in the left half. Move right pointer to mid-1.',
      },
      {
        left: 3, right: 3, mid: 3,
        prompt: 'mid=14, target=14. What do we do?',
        correctChoice: 'found',
        wrongExplanation: 'Mid equals target — return this index immediately.',
      },
    ],
    successMessage: 'Excellent. You narrowed the search space from 6 elements down to 1 in just 3 comparisons — O(log 6).',
  },

  // 2. Merge Sort — Sort Visualizer
  {
    id: 'merge-sort-pipeline',
    slug: 'merge-sort-visual-pipeline',
    title: 'Merge Sort Visual Pipeline',
    domain: 'DSA',
    difficulty: 'Medium',
    estimatedMinutes: 12,
    summary: 'Guide the divide-and-conquer split/merge phases in the correct recursive order.',
    input: 'arr=[9,4,7,1,3,6]',
    expectedOutput: '[1,3,4,6,7,9]',
    guide: {
      explanation: 'Merge sort divides the array recursively until each sub-array has one element, then merges them back in sorted order.',
      expectedAfterSolve: 'You should understand the split-then-merge recursion and why merging sorted halves takes O(n) time.',
      considerations: ['Base case: length 1 is already sorted', 'Both halves must be sorted before merging', 'Merge reads two pointers simultaneously'],
    },
    interactionType: 'sort-visualizer',
    initialArray: [9, 4, 7, 1, 3, 6],
    phases: [
      { label: 'Split into [9,4,7] and [1,3,6]', action: 'split', description: 'Divide the array at the midpoint.', arraySections: [[9, 4, 7], [1, 3, 6]] },
      { label: 'Split [9,4,7] into [9] and [4,7]', action: 'split', description: 'Keep dividing the left half.', arraySections: [[9], [4, 7], [1, 3, 6]] },
      { label: 'Split [4,7] into [4] and [7]', action: 'split', description: 'Down to single elements.', arraySections: [[9], [4], [7], [1, 3, 6]] },
      { label: 'Merge [4] and [7] into [4,7]', action: 'merge', description: 'Two single-element arrays merge in order.', arraySections: [[9], [4, 7], [1, 3, 6]] },
      { label: 'Merge [9] and [4,7] into [4,7,9]', action: 'merge', description: 'Left half fully sorted.', arraySections: [[4, 7, 9], [1, 3, 6]] },
      { label: 'Split [1,3,6] into [1] and [3,6]', action: 'split', description: 'Now divide the right half.', arraySections: [[4, 7, 9], [1], [3, 6]] },
      { label: 'Split [3,6] into [3] and [6]', action: 'split', description: 'Down to single elements.', arraySections: [[4, 7, 9], [1], [3], [6]] },
      { label: 'Merge [3] and [6] into [3,6]', action: 'merge', description: 'Merge right sub-halves.', arraySections: [[4, 7, 9], [1], [3, 6]] },
      { label: 'Merge [1] and [3,6] into [1,3,6]', action: 'merge', description: 'Right half fully sorted.', arraySections: [[4, 7, 9], [1, 3, 6]] },
      { label: 'Merge [4,7,9] and [1,3,6] into [1,3,4,6,7,9]', action: 'merge', description: 'Final merge produces sorted array.', arraySections: [[1, 3, 4, 6, 7, 9]] },
    ],
    successMessage: 'Perfect sequencing. You guided all 10 split/merge phases in correct recursive order.',
  },

  // 3. BFS Grid Escape — Grid Traversal
  {
    id: 'bfs-grid-escape',
    slug: 'bfs-grid-escape',
    title: 'BFS Grid Escape',
    domain: 'DSA',
    difficulty: 'Medium',
    estimatedMinutes: 10,
    summary: 'Click grid cells in correct BFS frontier order to find the shortest path.',
    input: 'grid=5×5, start=(0,0), end=(4,4)',
    expectedOutput: 'shortest_steps=8',
    guide: {
      explanation: 'BFS expands one level at a time from the start cell. Clicking cells in BFS order ensures you discover the shortest unweighted path.',
      expectedAfterSolve: 'You should know that BFS uses a queue and guarantees shortest path in unweighted grids.',
      considerations: ['Use FIFO queue, not a stack', 'Mark cells visited to avoid revisiting', 'Stop when the destination is dequeued'],
    },
    interactionType: 'grid-traversal',
    gridSize: 5,
    start: [0, 0],
    end: [4, 4],
    walls: [[1, 2], [2, 2], [3, 2]],
    correctOrder: [
      [0,0],[0,1],[1,0],[0,2],[1,1],[2,0],[1,3],[2,1],[3,0],[2,3],[3,1],[4,0],[3,3],[4,1],[4,3],[4,4],
    ],
    successMessage: 'Correct frontier expansion. BFS discovered the 8-step shortest path.',
  },

  // 4. Sliding Window — Window Slider
  {
    id: 'sliding-window-max-sum',
    slug: 'sliding-window-max-sum',
    title: 'Sliding Window Max Sum',
    domain: 'DSA',
    difficulty: 'Easy',
    estimatedMinutes: 7,
    summary: 'Step a fixed window across the array and mark when you spot the maximum sum.',
    input: 'arr=[4,2,1,7,8,1,2], k=3',
    expectedOutput: 'max_sum=16',
    guide: {
      explanation: 'A sliding window maintains a running sum by subtracting the outgoing element and adding the incoming one, avoiding recomputation.',
      expectedAfterSolve: 'You should understand why this is O(n) instead of O(nk) brute force.',
      considerations: ['Seed the first window before sliding', 'Only one add and one subtract per step', 'Track the best window seen so far'],
    },
    interactionType: 'window-slider',
    array: [4, 2, 1, 7, 8, 1, 2],
    k: 3,
    maxWindowStartIndex: 3,
    successMessage: 'Correct. Window [7,8,1] starting at index 3 gives the maximum sum of 16.',
  },

  // 5. Union-Find Islands — Grid Builder
  {
    id: 'union-find-islands',
    slug: 'union-find-dynamic-islands',
    title: 'Union-Find Dynamic Islands',
    domain: 'DSA',
    difficulty: 'Hard',
    estimatedMinutes: 15,
    summary: 'Add land cells one by one and watch islands merge via union-find.',
    input: 'positions=[[0,0],[0,1],[1,2],[2,1],[1,1]]',
    expectedOutput: 'island_counts=[1,1,2,3,1]',
    guide: {
      explanation: 'Each new land cell starts as its own island. If adjacent land exists, union-find merges components, reducing the island count.',
      expectedAfterSolve: 'You should understand path compression, union by rank, and how dynamic connectivity works.',
      considerations: ['Only union cells with different root representatives', 'Count decreases when two distinct components merge', 'Path compression optimises repeated find() calls'],
    },
    interactionType: 'grid-builder',
    gridSize: 3,
    positions: [[0, 0], [0, 1], [1, 2], [2, 1], [1, 1]],
    islandCountsAfterEach: [1, 1, 2, 3, 1],
    successMessage: 'All 5 land cells placed. Final merge through [1,1] collapsed 3 islands into 1.',
  },

  // 6. RAG Pipeline — Workflow Builder
  {
    id: 'rag-pipeline-assembly',
    slug: 'rag-pipeline-assembly',
    title: 'RAG Pipeline Assembly',
    domain: 'AI/ML',
    difficulty: 'Medium',
    estimatedMinutes: 10,
    summary: 'Build the canonical retrieval-augmented generation data flow.',
    input: 'query="How to reduce p95 latency?"',
    expectedOutput: 'answer references top-3 retrieved chunks',
    guide: {
      explanation: 'A RAG pipeline embeds the query, retrieves relevant document chunks, injects them as context, and then generates a grounded answer.',
      expectedAfterSolve: 'You should explain how retrieval prevents hallucination and how citations improve response trust.',
      considerations: ['Embed both documents and query with the same model', 'Retrieve before generation — never after', 'Attach source references for auditability'],
    },
    interactionType: 'workflow-builder',
    slots: ['Embed user query', 'Retrieve top-k docs', 'Assemble prompt context', 'Generate answer with LLM', 'Return cited response'],
    nodes: [
      { id: 'rag-embed', label: 'query → embedding model', hint: 'Convert text to vector' },
      { id: 'rag-retrieve', label: 'vector search (top-k)', hint: 'Find nearest document chunks' },
      { id: 'rag-prompt', label: 'prompt = query + context', hint: 'Inject evidence into prompt' },
      { id: 'rag-generate', label: 'LLM generates grounded answer', hint: 'Response should use retrieved context' },
      { id: 'rag-return', label: 'return answer + citations', hint: 'Expose provenance to user' },
      { id: 'rag-bad', label: 'Generate answer before retrieval', hint: 'This causes hallucination' },
    ],
    solution: ['rag-embed', 'rag-retrieve', 'rag-prompt', 'rag-generate', 'rag-return'],
    successMessage: 'Strong architecture. Retrieval is grounded before generation — no hallucination risk.',
  },

  // 7. Feature Engineering — Spot the Bug
  {
    id: 'feature-engineering-loop',
    slug: 'feature-engineering-loop',
    title: 'Feature Engineering Loop',
    domain: 'AI/ML',
    difficulty: 'Easy',
    estimatedMinutes: 9,
    summary: 'Find the data leakage mistake hidden in the preprocessing pipeline.',
    input: 'dataset=customer_churn.csv',
    expectedOutput: 'clean matrix with standardized numeric features',
    guide: {
      explanation: 'Data leakage occurs when information from validation/test data bleeds into the training process, producing falsely optimistic metrics.',
      expectedAfterSolve: 'You should recognise that scalers, encoders, and imputers must be fit only on training data.',
      considerations: ['Split before fitting any transformation', 'Apply fitted transformers to validation set separately', 'Pipelines in sklearn enforce this order automatically'],
    },
    interactionType: 'spot-the-bug',
    steps: [
      { id: 1, code: 'df = pd.read_csv("customer_churn.csv")', isCorrect: true, explanation: 'Loading the dataset is always the first step.' },
      { id: 2, code: 'df.fillna(df.mean(), inplace=True)', isCorrect: true, explanation: 'Imputing nulls on the full frame is acceptable before split when values are stable.' },
      { id: 3, code: 'scaler = StandardScaler()\ndf[numeric_cols] = scaler.fit_transform(df[numeric_cols])', isCorrect: false, explanation: 'Bug: scaler is fit on the full dataset including the validation rows. This leaks validation statistics into training. Fit only on X_train after the split.' },
      { id: 4, code: 'X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2)', isCorrect: true, explanation: 'Splitting after scaling caused the leakage above — this line should come before step 3.' },
      { id: 5, code: 'model.fit(X_train, y_train)', isCorrect: true, explanation: 'Training on the train split only — correct.' },
    ],
    bugIndex: 2,
    successMessage: 'Correct. Fitting the scaler before the train/val split leaks validation statistics into training.',
  },

  // 8. Gradient Descent — Parameter Slider
  {
    id: 'gradient-descent-steps',
    slug: 'gradient-descent-steps',
    title: 'Gradient Descent Steps',
    domain: 'AI/ML',
    difficulty: 'Medium',
    estimatedMinutes: 11,
    summary: 'Tune the learning rate and observe how it changes the loss curve.',
    input: 'X shape=(100,4), y shape=(100,)',
    expectedOutput: 'loss drops from 1.42 to 0.18 after 10 epochs',
    guide: {
      explanation: 'The learning rate controls step size during gradient descent. Too small means slow convergence; too large causes divergence.',
      expectedAfterSolve: 'You should understand the relationship between learning rate, convergence speed, and training stability.',
      considerations: ['Start with a moderate LR (1e-2) and adjust based on loss curve', 'A diverging loss (increasing) means LR is too high', 'Use learning rate schedulers to decay LR over time'],
    },
    interactionType: 'parameter-slider',
    epochs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    lrOptions: [
      { value: 0.001, label: '0.001 (too slow)', lossPoints: [1.42, 1.38, 1.34, 1.30, 1.27, 1.24, 1.21, 1.18, 1.16, 1.14], isOptimal: false, outcomeLabel: 'Converges but very slowly' },
      { value: 0.01, label: '0.01 (optimal)', lossPoints: [1.42, 1.10, 0.82, 0.61, 0.46, 0.35, 0.27, 0.22, 0.19, 0.18], isOptimal: true, outcomeLabel: 'Smooth convergence to 0.18' },
      { value: 0.1, label: '0.1 (unstable)', lossPoints: [1.42, 0.95, 1.20, 0.88, 1.15, 0.90, 1.05, 0.92, 1.02, 0.94], isOptimal: false, outcomeLabel: 'Oscillating — does not converge cleanly' },
      { value: 1.0, label: '1.0 (diverges)', lossPoints: [1.42, 2.10, 3.88, 6.20, 9.80, 14.2, 20.5, 28.9, 39.4, 52.1], isOptimal: false, outcomeLabel: 'Diverging — loss explodes' },
    ],
    successMessage: 'Correct. LR=0.01 delivers smooth convergence from 1.42 to 0.18 in 10 epochs.',
  },

  // 9. Classification Evaluation — Matrix Builder
  {
    id: 'classification-evaluation',
    slug: 'classification-evaluation-matrix',
    title: 'Classification Evaluation Matrix',
    domain: 'AI/ML',
    difficulty: 'Easy',
    estimatedMinutes: 8,
    summary: 'Drag predictions into the correct confusion matrix bucket to compute metrics.',
    input: 'y_true vs y_pred probabilities',
    expectedOutput: 'precision=0.75, recall=0.75, f1=0.75',
    guide: {
      explanation: 'The confusion matrix counts prediction outcomes into four buckets. Precision and recall are derived from these counts.',
      expectedAfterSolve: 'You should be able to compute precision, recall, and F1 manually from TP/FP/FN/TN counts.',
      considerations: ['Threshold choice shifts the TP/FP/FN/TN balance', 'High precision means fewer false positives', 'High recall means fewer false negatives'],
    },
    interactionType: 'matrix-builder',
    predictions: [
      { id: 'p1', label: 'Predicted P, Actual P', actual: 'P', predicted: 'P', bucket: 'TP' },
      { id: 'p2', label: 'Predicted P, Actual P', actual: 'P', predicted: 'P', bucket: 'TP' },
      { id: 'p3', label: 'Predicted P, Actual P', actual: 'P', predicted: 'P', bucket: 'TP' },
      { id: 'p4', label: 'Predicted P, Actual N', actual: 'N', predicted: 'P', bucket: 'FP' },
      { id: 'p5', label: 'Predicted N, Actual P', actual: 'P', predicted: 'N', bucket: 'FN' },
      { id: 'p6', label: 'Predicted N, Actual N', actual: 'N', predicted: 'N', bucket: 'TN' },
      { id: 'p7', label: 'Predicted N, Actual N', actual: 'N', predicted: 'N', bucket: 'TN' },
      { id: 'p8', label: 'Predicted N, Actual N', actual: 'N', predicted: 'N', bucket: 'TN' },
    ],
    successMessage: 'Matrix complete. Precision = 3/(3+1) = 0.75, Recall = 3/(3+1) = 0.75, F1 = 0.75.',
  },

  // 10. Agentic Orchestrator — Workflow Builder
  {
    id: 'agentic-refund-orchestrator',
    slug: 'agentic-refund-orchestrator',
    title: 'Agentic Refund Orchestrator',
    domain: 'AI/ML',
    difficulty: 'Hard',
    estimatedMinutes: 14,
    summary: 'Build a safe trigger-to-resolution multi-agent support workflow.',
    input: 'ticket=#RF-2219, reason="duplicate charge"',
    expectedOutput: 'refund approved, transaction reversed, user notified',
    guide: {
      explanation: 'Agentic workflows require a strict sequence: trigger → reasoning guardrail → tool action → communication → audit. Skipping guardrails creates compliance and financial risk.',
      expectedAfterSolve: 'You should understand how policy reasoning gates external API calls and why audit trails are mandatory.',
      considerations: ['Do not execute refund before policy check', 'Keep audit trail for every decision for compliance', 'Always close the loop with customer communication'],
    },
    interactionType: 'workflow-builder',
    slots: ['Receive customer trigger', 'Run policy compliance check', 'Execute payment API action', 'Send resolution message', 'Log audit trail'],
    nodes: [
      { id: 'ag-trigger', label: 'Inbound support email event', hint: 'Everything starts from a trigger' },
      { id: 'ag-policy', label: 'Policy reasoning agent', hint: 'Guardrails before any tool call' },
      { id: 'ag-action', label: 'Stripe refund API call', hint: 'Perform the operational action' },
      { id: 'ag-msg', label: 'Draft and send customer reply', hint: 'Communicate outcome clearly' },
      { id: 'ag-audit', label: 'Write compliance log entry', hint: 'Traceability for every decision' },
      { id: 'ag-bad', label: 'Refund before policy check', hint: 'Unsafe and non-compliant' },
    ],
    solution: ['ag-trigger', 'ag-policy', 'ag-action', 'ag-msg', 'ag-audit'],
    successMessage: 'Outstanding orchestration. Trigger → reasoning → tool action → communication → audit is intact.',
  },
]
