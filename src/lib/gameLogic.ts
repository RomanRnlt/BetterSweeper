/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import type { Cell } from '@/types/game'

const DIRECTIONS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
]

export function createEmptyBoard(width: number, height: number): Cell[][] {
  const board: Cell[][] = []
  for (let row = 0; row < height; row++) {
    board[row] = []
    for (let col = 0; col < width; col++) {
      board[row][col] = {
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborMines: 0,
        row,
        col,
      }
    }
  }
  return board
}

export function placeMines(board: Cell[][], mineCount: number, firstClickRow: number, firstClickCol: number): Cell[][] {
  const height = board.length
  const width = board[0]?.length || 0
  const newBoard = board.map(row => row.map(cell => ({ ...cell })))
  let minesPlaced = 0

  while (minesPlaced < mineCount) {
    const row = Math.floor(Math.random() * height)
    const col = Math.floor(Math.random() * width)

    // Don't place mine on first click or if already a mine
    if ((row === firstClickRow && col === firstClickCol) || newBoard[row][col].isMine) {
      continue
    }

    newBoard[row][col].isMine = true
    minesPlaced++
  }

  // Calculate neighbor mines
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      if (!newBoard[row][col].isMine) {
        newBoard[row][col].neighborMines = countNeighborMines(newBoard, row, col)
      }
    }
  }

  return newBoard
}

function countNeighborMines(board: Cell[][], row: number, col: number): number {
  const height = board.length
  const width = board[0]?.length || 0
  let count = 0

  for (const [dr, dc] of DIRECTIONS) {
    const newRow = row + dr
    const newCol = col + dc

    if (newRow >= 0 && newRow < height && newCol >= 0 && newCol < width) {
      if (board[newRow][newCol].isMine) {
        count++
      }
    }
  }

  return count
}

export function revealCell(board: Cell[][], row: number, col: number): Cell[][] {
  const height = board.length
  const width = board[0]?.length || 0
  const newBoard = board.map(row => row.map(cell => ({ ...cell })))

  if (row < 0 || row >= height || col < 0 || col >= width) {
    return newBoard
  }

  const cell = newBoard[row][col]

  if (cell.isRevealed || cell.isFlagged) {
    return newBoard
  }

  cell.isRevealed = true

  // If no neighbor mines, reveal all neighbors recursively
  if (cell.neighborMines === 0 && !cell.isMine) {
    for (const [dr, dc] of DIRECTIONS) {
      const newRow = row + dr
      const newCol = col + dc
      if (newRow >= 0 && newRow < height && newCol >= 0 && newCol < width) {
        if (!newBoard[newRow][newCol].isRevealed) {
          const recursiveBoard = revealCell(newBoard, newRow, newCol)
          // Copy revealed cells back
          for (let r = 0; r < height; r++) {
            for (let c = 0; c < width; c++) {
              if (recursiveBoard[r][c].isRevealed && !newBoard[r][c].isRevealed) {
                newBoard[r][c].isRevealed = true
              }
            }
          }
        }
      }
    }
  }

  return newBoard
}

export function toggleFlag(board: Cell[][], row: number, col: number): Cell[][] {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })))
  const cell = newBoard[row][col]

  if (!cell.isRevealed) {
    cell.isFlagged = !cell.isFlagged
  }

  return newBoard
}

export function checkWin(board: Cell[][]): boolean {
  for (const row of board) {
    for (const cell of row) {
      // If there's a non-mine cell that's not revealed, game is not won
      if (!cell.isMine && !cell.isRevealed) {
        return false
      }
    }
  }
  return true
}

export function revealAllMines(board: Cell[][]): Cell[][] {
  return board.map(row =>
    row.map(cell =>
      cell.isMine ? { ...cell, isRevealed: true } : cell
    )
  )
}

export function chordClick(board: Cell[][], row: number, col: number): Cell[][] {
  const height = board.length
  const width = board[0]?.length || 0
  const cell = board[row][col]

  console.log(`🔍 chordClick called on (${row}, ${col}), revealed: ${cell.isRevealed}, neighborMines: ${cell.neighborMines}`)

  // Only chord if the cell is revealed and has neighbor mines
  if (!cell.isRevealed || cell.neighborMines === 0) {
    console.log('❌ Cell not revealed or has no neighbor mines, returning original board')
    return board
  }

  // Count flagged neighbors
  let flaggedCount = 0
  for (const [dr, dc] of DIRECTIONS) {
    const newRow = row + dr
    const newCol = col + dc

    if (newRow >= 0 && newRow < height && newCol >= 0 && newCol < width) {
      if (board[newRow][newCol].isFlagged) {
        flaggedCount++
      }
    }
  }

  console.log(`🚩 Flagged neighbors: ${flaggedCount}, needed: ${cell.neighborMines}`)

  // Only chord if the number of flags matches the number
  if (flaggedCount !== cell.neighborMines) {
    console.log('❌ Flag count does not match, returning original board')
    return board
  }

  console.log('✅ Flag count matches! Revealing non-flagged neighbors...')

  // Reveal all non-flagged neighbors
  let newBoard = board
  let revealedCount = 0
  for (const [dr, dc] of DIRECTIONS) {
    const newRow = row + dr
    const newCol = col + dc

    if (newRow >= 0 && newRow < height && newCol >= 0 && newCol < width) {
      const neighborCell = newBoard[newRow][newCol]
      if (!neighborCell.isFlagged && !neighborCell.isRevealed) {
        console.log(`  Revealing cell (${newRow}, ${newCol})`)
        newBoard = revealCell(newBoard, newRow, newCol)
        revealedCount++
      }
    }
  }

  console.log(`🎉 Chord click revealed ${revealedCount} cells`)

  return newBoard
}
