/** @jest-environment jsdom */
// SPDX-FileCopyrightText: 2026 PNED G.I.E.
//
// SPDX-License-Identifier: Apache-2.0

import { act, createElement } from "react";
import { createRoot, Root } from "react-dom/client";
import GVariantsSearchBar from "../GVariantsSearchBar";
import { VARIANT_EXAMPLES, getVariantExamples } from "../variantExamples";

jest.mock("@/config/contentConfig", () => ({
  __esModule: true,
  default: { enableAllVariantSearch: false },
}));
jest.mock("@/i18n/navigation", () => ({
  Link: ({ children, ...props }: React.ComponentProps<"a">) =>
    createElement("a", props, children),
}));

describe("getVariantExamples", () => {
  it("returns the examples for a known reference genome", () => {
    expect(getVariantExamples("GRCh38")).toEqual(VARIANT_EXAMPLES.GRCh38);
    expect(getVariantExamples("GRCh37")).toEqual(["21-9411449-G-T"]);
  });

  it("returns no examples when no reference genome is selected", () => {
    expect(getVariantExamples("")).toEqual([]);
  });

  it("only contains variants in chromosome-position-ref-alt format", () => {
    const pattern = /^(?:[1-9]|1[0-9]|2[0-2]|X|Y)-[1-9]\d*-[ACGT]+-[ACGT]+$/i;
    Object.values(VARIANT_EXAMPLES)
      .flat()
      .forEach((variant) => expect(variant).toMatch(pattern));
  });
});

describe("GVariantsSearchBar variant examples", () => {
  let container: HTMLElement;
  let root: Root;

  beforeEach(async () => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () =>
      root.render(
        createElement(GVariantsSearchBar, {
          onSearchAction: jest.fn(),
          loading: false,
          datasetTypeOptions: [],
        })
      )
    );
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  const exampleButtons = () =>
    Array.from(
      container.querySelectorAll<HTMLButtonElement>(
        '[role="group"][aria-labelledby="variant-examples-label"] button'
      )
    ).map((button) => button.textContent);

  const selectRefGenome = async (value: string) => {
    const select = container.querySelector<HTMLSelectElement>("#refGenome")!;
    await act(async () => {
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
  };

  it("shows no examples before a reference genome is selected", () => {
    expect(exampleButtons()).toEqual([]);
  });

  it("shows the examples of the selected reference genome", async () => {
    await selectRefGenome("GRCh38");
    expect(exampleButtons()).toEqual(VARIANT_EXAMPLES.GRCh38);

    await selectRefGenome("GRCh37");
    expect(exampleButtons()).toEqual(VARIANT_EXAMPLES.GRCh37);
  });

  it("fills the variant field when an example is clicked", async () => {
    await selectRefGenome("GRCh38");
    const button = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent === "8-18499299-T-C"
    )!;

    await act(async () => button.click());

    expect(container.querySelector<HTMLInputElement>("#variant")!.value).toBe(
      "8-18499299-T-C"
    );
  });

  it("clears the variant when the reference genome changes", async () => {
    await selectRefGenome("GRCh38");
    const button = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent === "8-18499299-T-C"
    )!;
    await act(async () => button.click());

    await selectRefGenome("GRCh37");

    expect(container.querySelector<HTMLInputElement>("#variant")!.value).toBe(
      ""
    );
    expect(container.querySelector("#sex")).toBeNull();
  });
});
