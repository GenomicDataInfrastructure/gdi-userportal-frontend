// SPDX-FileCopyrightText: 2026 PNED G.I.E.
//
// SPDX-License-Identifier: Apache-2.0

"use client";

import { useTranslations } from "next-intl";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDatabase,
  faRobot,
  IconDefinition,
} from "@fortawesome/free-solid-svg-icons";

type EmptyCatalogueMessageProps = {
  namespace: string;
};

const ICONS_BY_NAMESPACE: Record<string, IconDefinition> = {
  datasets: faDatabase,
  aiModels: faRobot,
};

export default function EmptyCatalogueMessage({
  namespace,
}: Readonly<EmptyCatalogueMessageProps>) {
  const t = useTranslations(namespace);
  const icon = ICONS_BY_NAMESPACE[namespace] ?? faDatabase;

  return (
    <div className="col-start-0 col-span-12 flex flex-col items-center text-center py-16">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <FontAwesomeIcon icon={icon} className="text-2xl" />
      </div>
      <h2 className="mt-5 text-xl font-title">{t("emptyCatalogueTitle")}</h2>
      <p className="mt-2 max-w-md text-heading-secondary">
        {t("emptyCatalogueBody")}
      </p>
    </div>
  );
}
