// SPDX-FileCopyrightText: 2026 PNED G.I.E.
//
// SPDX-License-Identifier: Apache-2.0
"use client";

import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import ResultCount from "@/components/ResultCount";
import NoResultsMessage from "@/components/NoResultsMessage";
import EmptyCatalogueMessage from "@/components/EmptyCatalogueMessage";
import AiModelListContainer from "./AiModelListContainer";
import { use } from "react";
import PageContainer from "@/components/PageContainer";
import SearchBar from "@/components/Searchbar";
import FilterList from "@/app/datasets/FilterList";
import ActiveFilters from "@/app/datasets/ActiveFilters";
import AiModelsProvider, {
  useAiModels,
} from "@/providers/aiModels/AiModelsProvider";
import { UrlSearchParams } from "@/app/params";
import { useLocale } from "next-intl";
import contentConfig from "@/config/contentConfig";
import { useAiModelSupport } from "@/providers/AiModelSupportProvider";
import { BeaconAuthorizationProvider } from "@/providers/beacon/BeaconAuthorizationProvider";
import { FilterProvider, useFilters } from "@/providers/filters/FilterProvider";

type AiModelsPageProps = {
  searchParams: Promise<UrlSearchParams>;
};

function AiModelsSummary() {
  const { aiModelCount, isLoading, errorCode } = useAiModels();
  const { activeFilters } = useFilters();
  const hasAppliedFilters = activeFilters.length > 0;

  return (
    <>
      <ResultCount
        namespace="aiModels"
        count={aiModelCount}
        isLoading={isLoading}
        errorCode={errorCode}
      />
      <NoResultsMessage
        namespace="aiModels"
        count={aiModelCount}
        isLoading={isLoading}
        hasAppliedFilters={hasAppliedFilters}
      />
    </>
  );
}

function AiModelsPageBody({
  searchParams,
  currentPage,
}: {
  searchParams: UrlSearchParams;
  currentPage: number;
}) {
  const { aiModelCount, isLoading, errorCode } = useAiModels();
  const { activeFilters } = useFilters();
  const isEmptyCatalogue =
    !isLoading &&
    !errorCode &&
    aiModelCount === 0 &&
    activeFilters.length === 0 &&
    !searchParams.q;

  if (isEmptyCatalogue) {
    return <EmptyCatalogueMessage namespace="aiModels" />;
  }

  return (
    <>
      <div className="col-start-0 col-span-12 flex items-center justify-between xl:col-span-10 xl:col-start-2">
        <SearchBar
          searchParams={searchParams}
          basePath="/models"
          placeholderKey="search.aiModelsPlaceholder"
        />
      </div>
      <AiModelsSummary />
      <div className="col-start-0 col-span-12 flex flex-col gap-4 sm:block xl:hidden">
        <div className="my-4 h-fit">
          <FilterList />
        </div>
      </div>
      <div className="col-start-0 col-span-4 flex flex-col gap-y-6">
        <div className="col-start-0 col-span-4 mr-6 hidden h-fit xl:block px-6">
          <FilterList />
        </div>
      </div>
      <div className="col-span-12 xl:col-span-8">
        <ActiveFilters />
        <AiModelListContainer currentPage={currentPage} />
      </div>
    </>
  );
}

export default function AiModelsPage({ searchParams }: AiModelsPageProps) {
  const supportsAiModels = useAiModelSupport();
  if (!contentConfig.enableAiModel) {
    notFound();
  }

  const _searchParams = use(searchParams);
  const locale = useLocale();

  if (!supportsAiModels) {
    return (
      <PageContainer searchParams={_searchParams}>
        <div className="grid grid-cols-12">
          <EmptyCatalogueMessage namespace="aiModels" />
        </div>
      </PageContainer>
    );
  }

  if (!_searchParams.page) {
    redirect({ href: "/models?page=1", locale });
  }

  const currentPage = Number(_searchParams.page);

  return (
    <BeaconAuthorizationProvider isAuthenticated={false} enabled={false}>
      <PageContainer searchParams={_searchParams}>
        <div className="grid grid-cols-12">
          <FilterProvider>
            <AiModelsProvider searchParams={_searchParams}>
              <AiModelsPageBody
                searchParams={_searchParams}
                currentPage={currentPage}
              />
            </AiModelsProvider>
          </FilterProvider>
        </div>
      </PageContainer>
    </BeaconAuthorizationProvider>
  );
}
