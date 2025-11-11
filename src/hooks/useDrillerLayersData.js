import { useMemo } from 'react';
import { createListCollection } from "@penta-b/chakra-ui";

/**
 * Custom hook to transform layers data into select collections
 * @param {Array} layers - Array of layer objects with features
 * @param {Object} selectedValues - Object containing selected values for each layer
 * @returns {Array} Array of transformed layer data ready for rendering
 */
export const useDrillerLayersData = (layers, selectedValues) => {
  const layersData = useMemo(() => {
    if (!layers || layers.length === 0) return [];

    return layers.map((layer) => {
      const alias = layer.alias || "No Name";

      const items = (layer.features || []).map((f, index) => ({
        label: f?.properties?.[layer.displayField?.fieldName] || "No Name",
        value: f?.properties?.[layer.codeField?.fieldName] || "",
        id: `${layer.id}-${index}`,
      }));

      const collection = createListCollection({ items });
      const value = selectedValues[layer.id] ? [selectedValues[layer.id]] : [];
      
      return {
        layer,
        alias,
        collection,
        value
      };
    });
  }, [layers, selectedValues]);

  return layersData;
};
