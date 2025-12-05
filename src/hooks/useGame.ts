/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { useState, useEffect, useCallback } from 'react'
import type { GameState } from '@/types/game'
import type { GameSettings } from '@/types/settings'
import { DIFFICULTY_PRESETS } from '@/types/settings'
import {
  createEmptyBoard,
  placeMines,
  revealCell,
  toggleFlag as toggleFlagUtil,
  checkWin,
  revealAllMines,
  chordClick,
} from '@/lib/gameLogic'

export function useGame() {
  const [settings, setSettings] = useState<GameSettings>({
    ...DIFFICULTY_PRESETS.beginner,
    preset: 'beginner',
  })

  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(settings.width, settings.height),
    status: 'idle',
    flagCount: 0,
    mineCount: settings.mineCount,
    time: 0,
  })

  const [isFirstClick, setIsFirstClick] = useState(true)

  // Timer effect
  useEffect(() => {
    if (gameState.status !== 'playing') return

    const interval = setInterval(() => {
      setGameState(prev => ({
        ...prev,
        time: prev.time + 1,
      }))
    }, 1000)

    return () => clearInterval(interval)
  }, [gameState.status])

  const handleCellClick = useCallback((row: number, col: number) => {
    console.log('='.repeat(50))
    console.log(`🖱️ CELL CLICKED at (${row}, ${col})`)

    setGameState(prev => {
      const cell = prev.board[row][col]
      console.log(`📌 Cell info:`, {
        isRevealed: cell.isRevealed,
        isFlagged: cell.isFlagged,
        isMine: cell.isMine,
        neighborMines: cell.neighborMines,
        gameStatus: prev.status
      })

      if (prev.status === 'won' || prev.status === 'lost') {
        console.log('⏹️ Game already over, ignoring click')
        return prev
      }

      let newBoard = prev.board

      // If cell is already revealed and has a number, try chord clicking
      if (cell.isRevealed && cell.neighborMines > 0) {
        console.log(`🎯 Attempting chord click on cell (${row}, ${col}) with number ${cell.neighborMines}`)
        newBoard = chordClick(prev.board, row, col)

        console.log('📊 Board changed:', newBoard !== prev.board)

        // Check if any revealed cell is a mine (chord click hit a mine)
        let hitMine = false
        for (const row of newBoard) {
          for (const cell of row) {
            if (cell.isRevealed && cell.isMine) {
              hitMine = true
              break
            }
          }
          if (hitMine) break
        }

        if (hitMine) {
          console.log('💣 Hit a mine during chord click!')
          return {
            ...prev,
            board: revealAllMines(newBoard),
            status: 'lost',
          }
        }

        const won = checkWin(newBoard)
        console.log('✅ Chord click completed, won:', won)
        return {
          ...prev,
          board: newBoard,
          status: won ? 'won' : prev.status === 'idle' ? 'idle' : 'playing',
        }
      }

      // Normal click on unrevealed cell
      if (cell.isRevealed || cell.isFlagged) return prev

      // First click: place mines
      if (isFirstClick) {
        setIsFirstClick(false)
        newBoard = placeMines(prev.board, prev.mineCount, row, col)
      }

      // Reveal the cell
      newBoard = revealCell(newBoard, row, col)

      // Check if clicked on mine
      if (newBoard[row][col].isMine) {
        return {
          ...prev,
          board: revealAllMines(newBoard),
          status: 'lost',
        }
      }

      // Check win condition
      const won = checkWin(newBoard)

      return {
        ...prev,
        board: newBoard,
        status: won ? 'won' : 'playing',
      }
    })
  }, [isFirstClick])

  const handleCellRightClick = useCallback((row: number, col: number) => {
    setGameState(prev => {
      if (prev.status === 'won' || prev.status === 'lost') return prev

      const cell = prev.board[row][col]
      if (cell.isRevealed) return prev

      const newBoard = toggleFlagUtil(prev.board, row, col)
      const newFlagCount = cell.isFlagged ? prev.flagCount - 1 : prev.flagCount + 1

      return {
        ...prev,
        board: newBoard,
        flagCount: newFlagCount,
      }
    })
  }, [])

  const resetGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(settings.width, settings.height),
      status: 'idle',
      flagCount: 0,
      mineCount: settings.mineCount,
      time: 0,
    })
    setIsFirstClick(true)
  }, [settings])

  const handleSettingsChange = useCallback((newSettings: GameSettings) => {
    setSettings(newSettings)
    setGameState({
      board: createEmptyBoard(newSettings.width, newSettings.height),
      status: 'idle',
      flagCount: 0,
      mineCount: newSettings.mineCount,
      time: 0,
    })
    setIsFirstClick(true)
  }, [])

  return {
    gameState,
    settings,
    handleCellClick,
    handleCellRightClick,
    resetGame,
    handleSettingsChange,
  }
}
