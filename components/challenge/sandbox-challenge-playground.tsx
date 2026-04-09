'use client'

import type { SandboxChallenge } from '@/data/sandbox-challenges'
import { ChallengeWorkflowBuilder } from './challenge-workflow-builder'
import { ChallengeStepSimulation } from './challenge-step-simulation'
import { ChallengeSortVisualizer } from './challenge-sort-visualizer'
import { ChallengeGridTraversal } from './challenge-grid-traversal'
import { ChallengeWindowSlider } from './challenge-window-slider'
import { ChallengeGridBuilder } from './challenge-grid-builder'
import { ChallengeSpotTheBug } from './challenge-spot-the-bug'
import { ChallengeParameterSlider } from './challenge-parameter-slider'
import { ChallengeMatrixBuilder } from './challenge-matrix-builder'

type Props = { challenge: SandboxChallenge }

export const SandboxChallengePlayground = ({ challenge }: Props) => {
  switch (challenge.interactionType) {
    case 'workflow-builder':
      return <ChallengeWorkflowBuilder challenge={challenge} />
    case 'step-simulation':
      return <ChallengeStepSimulation challenge={challenge} />
    case 'sort-visualizer':
      return <ChallengeSortVisualizer challenge={challenge} />
    case 'grid-traversal':
      return <ChallengeGridTraversal challenge={challenge} />
    case 'window-slider':
      return <ChallengeWindowSlider challenge={challenge} />
    case 'grid-builder':
      return <ChallengeGridBuilder challenge={challenge} />
    case 'spot-the-bug':
      return <ChallengeSpotTheBug challenge={challenge} />
    case 'parameter-slider':
      return <ChallengeParameterSlider challenge={challenge} />
    case 'matrix-builder':
      return <ChallengeMatrixBuilder challenge={challenge} />
    default:
      return null
  }
}
