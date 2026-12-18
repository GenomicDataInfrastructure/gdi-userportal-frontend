// SPDX-FileCopyrightText: 2026 PNED G.I.E.
//
// SPDX-License-Identifier: Apache-2.0

// Example variants offered under the search bar, per reference genome.
// GRCh38 examples return hits in real MAP Stage 1 data; the GRCh37 example
// only returns hits in synthetic datasets.
export const VARIANT_EXAMPLES: Record<string, string[]> = {
  GRCh37: ["21-9411449-G-T"],
  GRCh38: [
    "1-11686443-T-C",
    "1-11687056-T-C",
    "1-11687280-C-G",
    "1-11687342-C-T",
    "8-18499299-T-C",
    "7-87566646-G-A",
  ],
};

export function getVariantExamples(refGenome: string): string[] {
  return VARIANT_EXAMPLES[refGenome] ?? [];
}
