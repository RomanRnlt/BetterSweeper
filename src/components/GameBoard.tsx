/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import React from 'react'
import type { Cell as CellType } from '@/types/game'
import { Cell } from '@/components/Cell'
import { generateColumnLabels } from '@/lib/utils'

interface GameBoardProps {
  board: CellType[][]
  onCellClick: (row: number, col: number) => void
  onCellRightClick: (row: number, col: number) => void
}

export function GameBoard({ board, onCellClick, onCellRightClick }: GameBoardProps) {
  const height = board.length
  const width = board[0]?.length || 0
  const columnLabels = generateColumnLabels(width)

  return (
    <div className="inline-block border-4 border-border rounded-lg overflow-hidden shadow-2xl">
      <div
        className="grid gap-0"
        style={{
          gridTemplateColumns: `40px repeat(${width}, minmax(0, 1fr))`,
          gridTemplateRows: `40px repeat(${height}, minmax(0, 1fr))`
        }}
      >
        {/* Top-left corner (empty) */}
        <div className="w-10 h-10 border border-border bg-muted/50" />

        {/* Column headers (A, B, C, ..., Z, AA, AB, ...) */}
        {columnLabels.map((label) => (
          <div
            key={`col-${label}`}
            className="w-10 h-10 border border-border bg-muted/50 flex items-center justify-center font-semibold text-xs text-muted-foreground"
          >
            {label}
          </div>
        ))}

        {/* Rows with row numbers and cells */}
        {board.map((row, rowIndex) => (
          <React.Fragment key={`row-${rowIndex}`}>
            {/* Row number */}
            <div
              className="w-10 h-10 border border-border bg-muted/50 flex items-center justify-center font-semibold text-sm text-muted-foreground"
            >
              {rowIndex + 1}
            </div>

            {/* Cells in this row */}
            {row.map((cell, colIndex) => (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                cell={cell}
                onClick={() => onCellClick(rowIndex, colIndex)}
                onRightClick={() => onCellRightClick(rowIndex, colIndex)}
              />
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
