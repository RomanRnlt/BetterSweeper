/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

export interface Cell {
  isMine: boolean
  isRevealed: boolean
  isFlagged: boolean
  neighborMines: number
  row: number
  col: number
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost'

export interface GameState {
  board: Cell[][]
  status: GameStatus
  flagCount: number
  mineCount: number
  time: number
}
