"use client";

import type { DocumentActionComponent } from "sanity";
import { useDocumentOperation } from "sanity";

export const PublishNowAction: DocumentActionComponent = (props) => {
  const { publish } = useDocumentOperation(props.id, props.type);

  return {
    label: "Publish now",
    disabled: Boolean(publish.disabled),
    group: ["default", "paneActions"],
    onHandle: () => {
      publish.execute();
      props.onComplete();
    },
  };
};
