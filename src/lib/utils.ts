/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Generate column labels (A, B, C, ..., Z, AA, AB, ..., AZ, BA, ...)
 */
export function generateColumnLabels(count: number): string[] {
  const labels: string[] = []

  for (let i = 0; i < count; i++) {
    let label = ''
    let num = i

    while (true) {
      label = String.fromCharCode(65 + (num % 26)) + label
      num = Math.floor(num / 26)

      if (num === 0) break
      num -= 1 // Adjust for Excel-style labeling
    }

    labels.push(label)
  }

  return labels
}
