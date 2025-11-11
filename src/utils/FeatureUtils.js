import { apiRegistry } from '@penta-b/ma-lib';
import { getProjection } from '../redux/selectors/selector';
import { showLoading, hideLoading, clearHighlight, addHighlight, setMapBBOX, addNotification } from '../redux/actions/action';
import { queryService } from '../services/queryService';
import { filterCondition, getKeyOfCondition } from '../utils/drillerUtils';

/**
 * Build query parameters for fetching layer values
 * @param {Object} parent - Parent layer
 * @param {Object} child - Child layer (optional)
 * @param {*} value - Filter value (optional)
 * @returns {Array} Query parameters array
 */
const buildGetValuesQuery = (parent, child, value) => {
  let layer = child || parent;
  let filter = null;

  if (child)
    filter = filterCondition(
      getKeyOfCondition(child, parent),
      value
    );
  else if (value)
    filter = filterCondition(parent?.codeField?.fieldName, value);

  const returns = [
    layer.displayField?.fieldName && { fieldName: layer.displayField.fieldName },
    layer.codeField?.fieldName && { fieldName: layer.codeField.fieldName },
  ].filter(Boolean);
  
  return [{
    dataSource: { "id": layer.id },
    filter,
    crs: getProjection().code,
    returns: returns
  }];
};

/**
 * Build query parameters for fetching feature geometry
 * @param {Object} layer - Layer to query
 * @param {*} value - Feature ID value
 * @returns {Array} Query parameters array
 */
const buildGetGeometryQuery = (layer, value) => {
  const filter = filterCondition(layer?.codeField?.fieldName, value);
  const returns = [{ fieldName: layer?.geometryField?.fieldName }];

  return [{
    dataSource: { "id": layer.id },
    filter,
    crs: getProjection().code,
    returns: returns
  }];
};

/**
 * Highlight a feature on the map and adjust map view
 * @param {Object} res - Query response containing feature geometry
 * @param {Function} addHighlighted - Function to add highlight to map
 * @param {Function} setMapBBOXed - Function to set map bounding box
 * @param {Function} hideLoaded - Function to hide loading state
 */
export const highlightFeature = (res, addHighlighted, setMapBBOXed, hideLoaded) => {
  try {
    const featureGeo = JSON.parse(res.data[0].features).features[0];
    if (featureGeo) {
      apiRegistry.getApis(["Feature"]).then(([Feature]) => {
        const feature = new Feature(featureGeo);
        addHighlighted(feature);
        setMapBBOXed(feature.getBBox());
        hideLoaded();
      });
    } else {
      hideLoaded();
    }
  } catch (error) {
    console.error('Error highlighting feature:', error);
    hideLoaded();
  }
};

/**
 * Get and highlight the geometry of a selected feature
 * @param {Object} layer - Layer containing the feature
 * @param {*} value - Feature ID value
 */
export const getGeometryOfFeature = (layer, value) => {
  showLoading();
  clearHighlight();
  
  const queryParams = buildGetGeometryQuery(layer, value);
  
  queryService.queryFeature(queryParams)
    .then((res) => {
      highlightFeature(
        res,
        (feature) => addHighlight(feature),
        (bbox) => setMapBBOX(bbox),
        () => hideLoading()
      );
    })
    .catch((error) => {
      console.error('Error getting feature geometry:', error);
      addNotification('Error highlighting feature', 'error');
      hideLoading();
    });
};

/**
 * Get values/features from a layer with optional parent-child filtering
 * @param {Object} parent - Parent layer
 * @param {Object} child - Child layer (optional)
 * @param {*} value - Filter value (optional)
 * @returns {Promise} Promise resolving to query results
 */
export const getValuesOfLayer = (parent, child, value) => {
  const queryParams = buildGetValuesQuery(parent, child, value);
  return queryService.queryFeature(queryParams);
};