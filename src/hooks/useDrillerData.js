import { useState, useEffect, useCallback } from 'react';
import { showLoading, hideLoading, addNotification } from '../redux/actions/action';
import { getSettings } from '../redux/selectors/selector';
import { getValuesOfLayer } from '../utils/FeatureUtils';

/**
 * Custom hook for managing driller data and layer features
 * Handles fetching, caching, and state management for layer data
 * @returns {Object} State and functions for data management
 */
export const useDrillerData = () => {
  const [state, setState] = useState({});

  const saveLayersFeatures = (layer, res) => {
    try {
      const data = JSON.parse(res.data[0].features).features;
      setState(prev => ({
        ...prev,
        [layer.id]: { ...layer, features: data }
      }));
    } catch (error) {
      addNotification('Error parsing feature data', 'error');
    }
  };

  const getValuesOfLayerThenSaveIt = useCallback((layer, child, value) => {
    showLoading();
    getValuesOfLayer(layer, child, value)
      .then((res) => saveLayersFeatures(child || layer, res))
      .catch(() => {
        addNotification('Error loading data', 'error');
      })
      .finally(() => {
        hideLoading();
      });
  }, [saveLayersFeatures]);

  const initializeFirstLayer = useCallback(() => {
    if (!getSettings()?.dataSettings?.levelOneLayer) return;

    const parentLayer = getSettings().dataSettings.levelOneLayer;
    getValuesOfLayerThenSaveIt(parentLayer, undefined, undefined);
  }, [getValuesOfLayerThenSaveIt]);

  useEffect(() => {
    initializeFirstLayer();
  }, []);

  return {
    state,
    getValuesOfLayerThenSaveIt
  };
};