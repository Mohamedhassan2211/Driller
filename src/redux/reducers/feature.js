import { SET_FEATURE_ID } from "../actions/constants";

const initialState = {
  featureId: []
};

/**
 * Driller reducer for managing selected feature IDs
 * Maintains array of selected features for each layer in the driller hierarchy
 * @param {Object} state - Current state
 * @param {Object} action - Redux action with type, layerName, and value
 * @returns {Object} Updated state
 */
export const drillerReducer = (state = initialState, action) => {
  if (action.type !== SET_FEATURE_ID) {
    return state;
  }

  // Clear all features if layerName is empty
  if (!action.layerName || action.layerName.length === 0) {
    return { ...state, featureId: [] };
  }

  // Find index of existing feature for this layer
  const featureIndex = state.featureId.findIndex(
    (feature) => Object.keys(feature)[0] === action.layerName
  );

  if (featureIndex === -1) {
    // Add new feature (layer doesn't exist yet)
    return {
      ...state,
      featureId: [...state.featureId, { [action.layerName]: action.value }]
    };
  }

  // Update existing feature and remove all children (layers after this one)
  const newFeatureId = [
    ...state.featureId.slice(0, featureIndex),
    { [action.layerName]: action.value }
  ];

  return { ...state, featureId: newFeatureId };
};
