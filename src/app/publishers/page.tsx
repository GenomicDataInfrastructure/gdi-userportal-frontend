// SPDX-FileCopyrightText: 2025 PNED G.I.E.
//
// SPDX-License-Identifier: Apache-2.0

import { Suspense } from "react";
import PageContainer from "@/components/PageContainer";
import ValueList from "@/components/ValueList";
import Error from "@/app/error";
import LoadingContainer from "@/components/LoadingContainer";
import {
  retrieveAiModelFilterValuesApi,
  retrieveFilterValuesApi,
} from "../api/discovery";
import { ValueLabel } from "@/app/api/discovery/open-api/schemas";
import { FilterValueType } from "@/app/api/discovery/additional-types";
import { UrlSearchParams } from "@/app/params";
import { getTranslations } from "next-intl/server";
import { getDiscoveryProvider } from "@/app/api/discovery/providers/factory";
import { providerSupportsAiModels } from "@/app/api/discovery/providers/types";
import contentConfig from "@/config/contentConfig";

async function getPublishers(): Promise<ValueLabel[]> {
  try {
    return await retrieveFilterValuesApi(FilterValueType.PUBLISHER);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function getPublisherAiModelCounts(): Promise<Map<string, number>> {
  const provider = getDiscoveryProvider();
  const supportsAiModels =
    contentConfig.enableAiModel && providerSupportsAiModels(provider);

  if (!supportsAiModels) {
    return new Map();
  }

  try {
    const aiModelPublishers = await retrieveAiModelFilterValuesApi(
      FilterValueType.PUBLISHER
    );
    return new Map(
      aiModelPublishers.map((item) => [item.value, item.count ?? 0])
    );
  } catch (error) {
    console.error(error);
    return new Map();
  }
}

type PublishersPageProps = {
  searchParams: Promise<UrlSearchParams>;
};

export default async function PublishersPage({
  searchParams,
}: PublishersPageProps) {
  const t = await getTranslations("publishers");
  const _searchParams = await searchParams;
  let publishers: ValueLabel[];

  try {
    publishers = await getPublishers();
  } catch (error) {
    console.error(error);
    return <Error statusCode={500} />;
  }

  const aiModelCountsByPublisher = await getPublisherAiModelCounts();

  return (
    <PageContainer
      searchParams={_searchParams}
      className="container mx-auto px-4 pt-5"
    >
      <div className="my-8 flex items-center gap-2 px-4 sm:px-6 lg:px-8">
        <h1 className="text-left font-title text-2xl sm:text-3xl">
          {t("title")}
        </h1>
        <span className="bg-info text-white text-sm px-2 py-1 rounded-full">
          {publishers.length}
        </span>
      </div>
      <Suspense
        fallback={
          <LoadingContainer
            text={t("loading")}
            className="mt-4 px-4 text-center sm:mt-8 sm:px-8"
          />
        }
      >
        {publishers.length > 0 ? (
          <ValueList
            items={publishers}
            filterKey={FilterValueType.PUBLISHER}
            title={t("title")}
            aiModelCountsByValue={aiModelCountsByPublisher}
          />
        ) : (
          <p className="text-center text-sm text-info">{t("empty")}</p>
        )}
      </Suspense>
    </PageContainer>
  );
}
