/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { Flag, Skull } from 'lucide-react'
import type { Cell as CellType } from '@/types/game'
import { cn } from '@/lib/utils'

interface CellProps {
  cell: CellType
  onClick: () => void
  onRightClick: () => void
}

const NUMBER_COLORS = {
  1: 'text-blue-500',
  2: 'text-green-500',
  3: 'text-red-500',
  4: 'text-purple-500',
  5: 'text-yellow-500',
  6: 'text-cyan-500',
  7: 'text-black dark:text-white',
  8: 'text-gray-500',
}

export function Cell({ cell, onClick, onRightClick }: CellProps) {
  const handleClick = () => {
    // Always call onClick, let the game logic decide what to do
    // This allows chord-clicking on revealed cells
    onClick()
  }

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    onRightClick()
  }

  const getCellContent = () => {
    if (cell.isFlagged) {
      return <Flag className="w-5 h-5 text-red-500" />
    }

    if (!cell.isRevealed) {
      return null
    }

    if (cell.isMine) {
      return <Skull className="w-5 h-5 text-foreground" />
    }

    if (cell.neighborMines > 0) {
      return (
        <span className={cn('font-bold text-sm', NUMBER_COLORS[cell.neighborMines as keyof typeof NUMBER_COLORS])}>
          {cell.neighborMines}
        </span>
      )
    }

    return null
  }

  return (
    <button
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      className={cn(
        'w-10 h-10 border border-border flex items-center justify-center transition-all',
        'hover:bg-accent/50',
        cell.isRevealed
          ? cell.isMine
            ? 'bg-destructive/20'
            : 'bg-accent/30'
          : 'bg-card hover:bg-accent/50',
        'active:scale-95'
      )}
    >
      {getCellContent()}
    </button>
  )
}
