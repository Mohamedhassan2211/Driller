import { systemShowLoading, systemHideLoading, systemAddNotification, store, actionsRegistry } from "@penta-b/ma-lib";

/**
 * Redux action creators for driller plugin
 * All actions dispatch through the global store from @penta-b/ma-lib
 */

/**
 * Show loading spinner
 */
export const showLoading = () => {
	store.dispatch(systemShowLoading());
};

/**
 * Hide loading spinner
 */
export const hideLoading = () => {
	store.dispatch(systemHideLoading());
};

/**
 * Clear all map highlights
 */
export const clearHighlight = () => {
	store.dispatch(actionsRegistry.getActionCreator("clearHighlight"));
};

/**
 * Add a feature highlight to the map
 * @param {Object} feature - Feature object to highlight
 */
export const addHighlight = (feature) => {
	store.dispatch(actionsRegistry.getActionCreator("addHighlight", feature));
};

/**
 * Set map bounding box
 * @param {Array} bbox - Bounding box coordinates [minX, minY, maxX, maxY]
 */
export const setMapBBOX = (bbox) => {
	store.dispatch(actionsRegistry.getActionCreator("setMapBBOX", bbox));
};

/**
 * Add notification message
 * @param {string} message - Notification message
 * @param {string} type - Notification type ('info', 'success', 'error', 'warning')
 */
export const addNotification = (message, type = 'info') => {
	store.dispatch(systemAddNotification(message, type));
};

/**
 * Dispatch selected feature IDs to store
 * @param {Object} newFeaturesIds - Object mapping layer IDs to feature IDs
 */
export const dispatchSetFeatureId = (newFeaturesIds) => {
	store.dispatch(actionsRegistry.getActionCreator("dispatchSetFeatureId", newFeaturesIds));
};

/**
 * Remove a component from the layout
 * @param {string} componentId - ID of component to remove
 */
export const removeComponent = (componentId) => {
	if (componentId) {
		store.dispatch(actionsRegistry.getActionCreator('removeComponent', componentId));
	}
};

/**
 * Remove current component from the layout
 * @param {string} currentComponentId - ID of current component to remove
 */
export const removeCurrentComponent = (currentComponentId) => {
	if (currentComponentId) {
		store.dispatch(actionsRegistry.getActionCreator('removeComponent', currentComponentId));
	}
};
