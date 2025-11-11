import { useEffect, useCallback, useState, useMemo } from 'react';
import { getChild } from '../utils/drillerUtils';
import { useDrillerData } from './useDrillerData';
import { getGeometryOfFeature } from '../utils/FeatureUtils';
import { dispatchSetFeatureId, clearHighlight, removeCurrentComponent } from '../redux/actions/action';

/**
 * Main driller hook that orchestrates all driller functionality
 * Manages layer selection, data fetching, and map interactions
 * @returns {Object} Hook state and functions
 * @property {Array} layers - Array of layer objects with their features
 * @property {Function} handleDropdownChange - Handler for dropdown selection changes
 * @property {Object} selectedValues - Currently selected values for each layer
 */
export const useDriller = () => {
  // Data management
  const { state, getValuesOfLayerThenSaveIt } = useDrillerData();

  const layers = useMemo(() => {
    return Object.values(state || {});
  }, [state]);

  const [selectedValues, setSelectedValues] = useState({});

  // Inlined dropdown change handler (moved from useDrillerDropdown)
  const onChangeDropDown = useCallback((layer, option) => {
    const value = option?.value || '';
    if (!layer || !value) return;

    dispatchSetFeatureId({ [layer.id]: value });

    const child = getChild(layer);
    if (child) {
      getValuesOfLayerThenSaveIt(layer, child, value);
    }

    getGeometryOfFeature(layer, value);
  }, [getValuesOfLayerThenSaveIt]);

  const handleDropdownChange = (layer, selectedOption) => {
    setSelectedValues(prev => ({
      ...prev,
      [layer.id]: selectedOption.value
    }));
    onChangeDropDown(layer, selectedOption);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearHighlight();
      removeCurrentComponent();
    };
  }, []);

  return { layers, handleDropdownChange, selectedValues };
};
