// SPDX-FileCopyrightText: 2025 PNED G.I.E.
//
// SPDX-License-Identifier: Apache-2.0
"use client";

import { redirect } from "@/i18n/navigation";
import DatasetCount from "./DatasetCount";
import DatasetListContainer from "./DatasetListContainer";
import FilterList from "./FilterList";
import NoDatasetMessage from "./NoDatasetMessage";
import EmptyCatalogueMessage from "@/components/EmptyCatalogueMessage";
import { useFilters } from "@/providers/filters/FilterProvider";
import { use } from "react";
import PageContainer from "@/components/PageContainer";
import SearchBar from "@/components/Searchbar";
import ActiveFilters from "@/app/datasets/ActiveFilters";
import DatasetsProvider, {
  useDatasets,
} from "@/providers/datasets/DatasetsProvider";
import Error from "@/app/error";
import { UrlSearchParams } from "@/app/params";
import { useLocale } from "next-intl";
import { useSession } from "next-auth/react";
import BeaconToggle from "./BeaconToggle";
import BeaconErrorAlert from "./BeaconErrorAlert";
import { BeaconAuthorizationProvider } from "@/providers/beacon/BeaconAuthorizationProvider";
import contentConfig from "@/config/contentConfig";

type DatasetsPageProps = {
  searchParams: Promise<UrlSearchParams>;
};

function BeaconErrorWrapper() {
  const { beaconError } = useDatasets();
  return beaconError ? (
    <div className="col-start-0 col-span-12 xl:col-span-10 xl:col-start-2">
      <BeaconErrorAlert error={beaconError} />
    </div>
  ) : null;
}

function DatasetsPageBody({
  searchParams,
  currentPage,
}: {
  searchParams: UrlSearchParams;
  currentPage: number;
}) {
  const { datasetCount, isLoading, errorCode } = useDatasets();
  const { activeFilters } = useFilters();
  const isEmptyCatalogue =
    !isLoading &&
    !errorCode &&
    datasetCount === 0 &&
    activeFilters.length === 0 &&
    !searchParams.q;

  if (isEmptyCatalogue) {
    return <EmptyCatalogueMessage namespace="datasets" />;
  }

  return (
    <>
      <div className="col-start-0 col-span-12 flex items-center justify-between xl:col-span-10 xl:col-start-2">
        <SearchBar searchParams={searchParams} />
      </div>

      {contentConfig.beaconSearchEnabled && (
        <div className="mt-4 col-start-0 col-span-12 xl:col-span-10 xl:col-start-2">
          <BeaconToggle />
        </div>
      )}

      <BeaconErrorWrapper />
      <DatasetCount />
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
        <NoDatasetMessage />
        <DatasetListContainer currentPage={currentPage} />
      </div>
    </>
  );
}

export default function DatasetsPage({ searchParams }: DatasetsPageProps) {
  const _searchParams = use(searchParams);
  const locale = useLocale();
  const { data: session } = useSession();

  if (!_searchParams.page) {
    redirect({ href: "/datasets?page=1", locale });
  }

  const currentPage = Number(_searchParams.page);

  const { error } = useFilters();

  if (error) {
    return <Error statusCode={error.statusCode} />;
  }

  return (
    <BeaconAuthorizationProvider isAuthenticated={!!session?.user}>
      <PageContainer searchParams={_searchParams}>
        <div className="grid grid-cols-12">
          <DatasetsProvider searchParams={_searchParams}>
            <DatasetsPageBody
              searchParams={_searchParams}
              currentPage={currentPage}
            />
          </DatasetsProvider>
        </div>
      </PageContainer>
    </BeaconAuthorizationProvider>
  );
}
