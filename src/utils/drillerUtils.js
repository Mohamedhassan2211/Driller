import { getSettings } from "../redux/selectors/selector";

/**
 * Create a filter condition for querying features
 * @param {string} key - Field name to filter on
 * @param {*} value - Value to filter by
 * @returns {Object} Filter condition object for query
 */
export const filterCondition = (key, value) => ({
  conditionList: [{ tabularCondition: { key, operator: '=', value } }],
});

/**
 * Get the child layer of a given parent layer
 * Uses object map for O(1) lookup performance
 * @param {Object} parent - Parent layer object
 * @returns {Object|null} Child layer object or null if no child exists
 */
export const getChild = (parent) => {
  if (!parent?.id) return null;
  
  const { levelOneLayer, levelTwoLayer, levelThreeLayer, levelFourLayer, levelFiveLayer } =
    getSettings().dataSettings || {};
  
  const childMap = {
    [levelOneLayer?.id]: levelTwoLayer,
    [levelTwoLayer?.id]: levelThreeLayer,
    [levelThreeLayer?.id]: levelFourLayer,
    [levelFourLayer?.id]: levelFiveLayer,
  };
  
  return childMap[parent.id] || null;
};

/**
 * Get the field name to use for filtering child layer based on parent relationship
 * The child layer defines which field name to use for filtering against the parent
 * 
 * Example: 
 * - Level 3 (المناطق) has levelTwoField = "network_code"
 * - This means: filter Level 3 WHERE network_code = selected_value_from_Level_2
 * 
 * @param {Object} child - Child layer object with levelOneField, levelTwoField, etc.
 * @param {Object} parent - Parent layer object
 * @returns {string} Field name to use in filter condition
 */
export const getKeyOfCondition = (child, parent) => {
  if (!child) return parent?.codeField?.fieldName;
  
  const { levelOneLayer, levelTwoLayer, levelThreeLayer, levelFourLayer } =
    getSettings().dataSettings || {};
  
  // Determine which level the parent is, then use the corresponding field from child
  if (parent.id === levelOneLayer?.id && child.levelOneField?.fieldName) {
    return child.levelOneField.fieldName;
  }
  if (parent.id === levelTwoLayer?.id && child.levelTwoField?.fieldName) {
    return child.levelTwoField.fieldName;
  }
  if (parent.id === levelThreeLayer?.id && child.levelThreeField?.fieldName) {
    return child.levelThreeField.fieldName;
  }
  if (parent.id === levelFourLayer?.id && child.levelFourField?.fieldName) {
    return child.levelFourField.fieldName;
  }
  
  // Fallback: use parent's codeField
  return parent?.codeField?.fieldName;
};